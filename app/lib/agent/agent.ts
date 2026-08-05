import prisma from "@/app/lib/prisma";
import type {
  AgentConversationMessage,
  AgentErrorData,
  AgentRequest,
  AgentResponse,
  DetectedIntent,
} from "@/app/lib/agent/types";
import {
  generateGeminiResponse,
  narrateCommerceResult,
} from "@/app/lib/agent/gemini";
import { searchFAQ } from "@/app/lib/agent/tools/faq";
import { getLatestOrder, getOrderHistory } from "@/app/lib/agent/tools/orders";
import {
  compareProducts,
  getProduct,
  searchProducts,
} from "@/app/lib/agent/tools/products";
import { recommendProducts } from "@/app/lib/agent/tools/recommendations";
import { getCustomerReviews } from "@/app/lib/agent/tools/reviews";
import { parseDatabaseId } from "@/app/lib/agent/tools/shared";
import { getWishlist } from "@/app/lib/agent/tools/wishlist";

const FAQ_PATTERN =
  /\b(return|refund|exchange|shipping|delivery|policy|policies|payment|cancel|warranty|faq)\b/i;
const RECOMMENDATION_PATTERN =
  /\b(recommend|recommendation|suggest|suggestion|personalized|similar)\b/i;
const WISHLIST_PATTERN = /\b(wishlist|wish list|saved items?|favorites?)\b/i;
const REVIEW_PATTERN = /\b(my reviews?|reviews? (?:i|that i) wrote|feedback)\b/i;
const ORDER_PATTERN =
  /\b(order(?:s|ed)?|tracking|track|shipment|shipments?|package|packages?|purchase(?:s|d)?|bought|bought items?|shipping)\b/i;
const PURCHASE_HISTORY_PATTERN =
  /\b(my purchases|recent purchases|items? i (?:bought|ordered|purchased)|show (?:my )?(?:ordered items|purchased products|purchases)|products? i (?:bought|ordered|purchased)|purchase history|order history|ordered items)\b/i;
const LATEST_PATTERN =
  /\b(latest|last|recent|newest|where is|track|tracking|status|shipment status)\b/i;
const COMPARE_PATTERN = /\b(compare|comparison|versus|vs\.?)\b/i;
const PRODUCT_DETAIL_PATTERN =
  /\b(product details?|details? (?:for|about|of)|tell me about|product info)\b/i;
const PRODUCT_SEARCH_PATTERN =
  /\b(find|search|show|looking for|shop|buy|products?|laptop|phone|phones?|shoes?|headphones?|keyboard|gift)\b/i;
const COMPARE_FOLLOW_UP_PATTERN =
  /\b(which two|name at least two|would you like to compare|two (?:phones|products|items) would you like)\b/i;

function cleanSearchQuery(message: string): string {
  return message
    .replace(/[₹$]\s?[\d,]+(?:\.\d+)?/g, " ")
    .replace(
      /\b(?:find|search|show|me|please|products?|items?|looking for|i want|i need|under|below|less than)\b/gi,
      " "
    )
    .replace(/\s+/g, " ")
    .trim();
}

function extractMaxPrice(message: string): number | undefined {
  const match = message.match(
    /(?:under|below|less than|up to|max(?:imum)?(?: budget)?(?: of)?)\s*[₹$]?\s*([\d,]+(?:\.\d+)?)/i
  );
  if (!match?.[1]) return undefined;

  const value = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

function extractComparisonTerms(message: string): string[] {
  const content = message
    .replace(/^.*?\b(?:compare|comparison between)\b/i, "")
    .replace(/[?.!]+$/g, "")
    .trim();

  if (!content) return [];

  return content
    .split(/\s+(?:vs\.?|versus|and|with)\s+|,/i)
    .map((term) =>
      term
        .replace(
          /\b(?:compare|products?|phones?|items?|please|for me|before i buy)\b/gi,
          " "
        )
        .replace(/\s+/g, " ")
        .trim()
    )
    .filter((term) => term.length > 1 && !/^(phones?|products?|items?)$/i.test(term))
    .slice(0, 4);
}

function extractProductReference(message: string): string {
  return message
    .replace(PRODUCT_DETAIL_PATTERN, " ")
    .replace(/\b(?:product|please)\b/gi, " ")
    .replace(/[?.!]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function lastAssistantMessage(
  history?: AgentConversationMessage[]
): string | null {
  if (!history?.length) return null;
  for (let index = history.length - 1; index >= 0; index -= 1) {
    if (history[index].role === "assistant") {
      return history[index].content;
    }
  }
  return null;
}

function isCompareFollowUp(
  message: string,
  history?: AgentConversationMessage[]
): boolean {
  const lastAssistant = lastAssistantMessage(history);
  if (!lastAssistant || !COMPARE_FOLLOW_UP_PATTERN.test(lastAssistant)) {
    return false;
  }

  const terms = extractComparisonTerms(message);
  return terms.length >= 2 || /\bvs\.?\b|versus|,|\band\b/i.test(message);
}

export function detectIntent(
  message: string,
  history?: AgentConversationMessage[]
): DetectedIntent {
  const normalized = message.trim();

  if (isCompareFollowUp(normalized, history)) {
    return {
      intent: "compare",
      tool: "products.compare",
      comparisonTerms: extractComparisonTerms(normalized),
    };
  }

  if (COMPARE_PATTERN.test(normalized)) {
    return {
      intent: "compare",
      tool: "products.compare",
      comparisonTerms: extractComparisonTerms(normalized),
    };
  }

  if (WISHLIST_PATTERN.test(normalized)) {
    return { intent: "wishlist", tool: "wishlist.get" };
  }

  if (REVIEW_PATTERN.test(normalized)) {
    return { intent: "reviews", tool: "reviews.get" };
  }

  if (PURCHASE_HISTORY_PATTERN.test(normalized)) {
    return { intent: "order-history", tool: "orders.history" };
  }

  if (
    ORDER_PATTERN.test(normalized) &&
    !/\b(policy|policies|faq|return|refund|warranty|payment method)\b/i.test(
      normalized
    )
  ) {
    const asksHistory =
      /\b(history|all orders|past orders|previous orders|purchases|bought|ordered items|purchased products)\b/i.test(
        normalized
      );
    const asksLatest = LATEST_PATTERN.test(normalized);

    if (asksHistory && !/\b(latest|last|newest)\b/i.test(normalized)) {
      return { intent: "order-history", tool: "orders.history" };
    }

    if (asksLatest || /\b(package|shipment|tracking|shipping)\b/i.test(normalized)) {
      return { intent: "latest-order", tool: "orders.latest" };
    }

    return { intent: "order-history", tool: "orders.history" };
  }

  if (RECOMMENDATION_PATTERN.test(normalized)) {
    return { intent: "recommendation", tool: "recommendations.get" };
  }

  if (FAQ_PATTERN.test(normalized)) {
    return {
      intent: "faq",
      tool: "faq.search",
      searchQuery: normalized,
    };
  }

  if (PRODUCT_DETAIL_PATTERN.test(normalized)) {
    return {
      intent: "product-detail",
      tool: "products.get",
      productReference: extractProductReference(normalized),
    };
  }

  if (PRODUCT_SEARCH_PATTERN.test(normalized)) {
    return {
      intent: "product-search",
      tool: "products.search",
      searchQuery: cleanSearchQuery(normalized),
      maxPrice: extractMaxPrice(normalized),
    };
  }

  return { intent: "unknown", tool: null };
}

async function withNarration(
  request: AgentRequest,
  customerFirstName: string,
  intent: DetectedIntent["intent"],
  tool: DetectedIntent["tool"],
  data: unknown,
  fallback: string
): Promise<AgentResponse> {
  const response = await narrateCommerceResult({
    customerFirstName,
    userMessage: request.message,
    intent,
    tool,
    toolData: data,
    history: request.history,
    fallback,
  });

  return {
    intent,
    tool,
    response,
    data,
  };
}

/**
 * Phase 1 conversational controller (kept for compatibility / debugging).
 */
export async function runConversationalAgent(
  request: AgentRequest
): Promise<AgentResponse> {
  const customerDatabaseId = parseDatabaseId(request.customerId);
  if (!customerDatabaseId) {
    return errorResponse(
      "INVALID_REQUEST",
      "A valid customer ID is required before the commerce agent can help."
    );
  }

  const customer = await prisma.customer.findUnique({
    where: { id: customerDatabaseId },
    select: { id: true },
  });

  if (!customer) {
    return errorResponse(
      "CUSTOMER_NOT_FOUND",
      "Customer not found. Identify an existing customer before using the commerce agent."
    );
  }

  const result = await generateGeminiResponse({
    message: request.message,
    history: request.history,
  });

  return {
    intent: "conversation",
    tool: null,
    response: result.text,
    data: {
      provider: "gemini",
      model: result.model,
      phase: 1,
    },
  };
}

export async function runCommerceAgent(
  request: AgentRequest
): Promise<AgentResponse> {
  const customerDatabaseId = parseDatabaseId(request.customerId);
  if (!customerDatabaseId) {
    return errorResponse(
      "INVALID_REQUEST",
      "A valid customer ID is required before the commerce agent can help."
    );
  }

  const customer = await prisma.customer.findUnique({
    where: { id: customerDatabaseId },
    select: { id: true, firstName: true },
  });

  if (!customer) {
    return errorResponse(
      "CUSTOMER_NOT_FOUND",
      "Customer not found. Identify an existing customer before using the commerce agent."
    );
  }

  const detected = detectIntent(request.message, request.history);
  const firstName = customer.firstName;

  switch (detected.intent) {
    case "product-search": {
      const products = await searchProducts({
        query: detected.searchQuery,
        maxPrice: detected.maxPrice,
      });
      const data = {
        products,
        query: detected.searchQuery ?? "",
        maxPrice: detected.maxPrice ?? null,
      };
      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        data,
        products.length > 0
          ? `I found ${products.length} product${products.length === 1 ? "" : "s"} matching your search.`
          : "I couldn't find an active product matching that search. Try a broader product name or budget."
      );
    }

    case "product-detail": {
      const product = detected.productReference
        ? await getProduct(detected.productReference)
        : null;
      const data = { product };
      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        data,
        product
          ? `Here are the current details for ${product.name}.`
          : "Tell me the product name, SKU, or product ID you want to inspect."
      );
    }

    case "compare": {
      const terms = detected.comparisonTerms ?? [];
      // Comparison always executes before Gemini sees or narrates the result.
      // With insufficient terms the verified result is an empty comparison,
      // which Gemini uses only to ask for the missing product names.
      const products = await compareProducts(terms);
      const categoryHint = /\bphones?\b/i.test(request.message)
        ? "phones"
        : /\blaptops?\b/i.test(request.message)
          ? "laptops"
          : "products";
      const data = {
        products,
        requestedProducts: terms,
        needsProductNames: terms.length < 2,
        categoryHint,
      };

      if (terms.length < 2) {
        const response = await narrateCommerceResult({
          customerFirstName: firstName,
          userMessage: request.message,
          intent: detected.intent,
          tool: detected.tool,
          toolData: data,
          history: request.history,
          fallback: `Sure, ${firstName}. Which two ${categoryHint} would you like to compare?`,
        });

        return {
          intent: detected.intent,
          tool: detected.tool,
          response,
          data,
        };
      }

      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        data,
        products.length >= 2
          ? `I found ${products.length} products to compare across price, rating, brand, inventory, and category.`
          : "I couldn't resolve at least two matching products. Try using exact product names or SKUs."
      );
    }

    case "latest-order": {
      const order = await getLatestOrder(request.customerId);
      const data = { order };
      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        data,
        order
          ? `Your latest order ${order.orderNumber} is ${order.orderStatus.toLowerCase()}.`
          : `You don't have any orders yet, ${firstName}.`
      );
    }

    case "order-history": {
      const orders = await getOrderHistory(request.customerId);
      const data = { orders };
      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        data,
        orders.length > 0
          ? `I found ${orders.length} recent order${orders.length === 1 ? "" : "s"} in your history.`
          : `You don't have any orders yet, ${firstName}.`
      );
    }

    case "wishlist": {
      const items = await getWishlist(request.customerId);
      const data = { items };
      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        data,
        items.length > 0
          ? `I found ${items.length} item${items.length === 1 ? "" : "s"} in your wishlist. Would you like me to summarize them or show all of them?`
          : "Your wishlist is currently empty."
      );
    }

    case "reviews": {
      const reviews = await getCustomerReviews(request.customerId);
      const data = { reviews };
      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        data,
        reviews.length > 0
          ? `You have written ${reviews.length} review${reviews.length === 1 ? "" : "s"}.`
          : "You haven't written any reviews yet."
      );
    }

    case "faq": {
      const faqs = await searchFAQ(detected.searchQuery ?? request.message);
      const data = { faqs, query: detected.searchQuery ?? request.message };
      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        data,
        faqs.length > 0
          ? faqs[0].answer
          : "I couldn't find a matching FAQ. Try asking about returns, shipping, refunds, or payments."
      );
    }

    case "recommendation": {
      const recommendation = await recommendProducts(request.customerId);
      const categorySummary = recommendation.basedOn.categories.slice(0, 3);
      return withNarration(
        request,
        firstName,
        detected.intent,
        detected.tool,
        recommendation,
        recommendation.products.length > 0
          ? categorySummary.length > 0
            ? `I found several products based on your previous interests in ${categorySummary.join(", ")}. Here are my top recommendations.`
            : `I found ${recommendation.products.length} highly rated products to help you get started.`
          : "I couldn't generate recommendations from the current catalog."
      );
    }

    case "unknown":
    default: {
      const result = await generateGeminiResponse({
        message: request.message,
        history: request.history,
      });

      return {
        intent: "conversation",
        tool: null,
        response: result.text,
        data: {
          provider: "gemini",
          model: result.model,
          fallbackFrom: "unknown",
        },
      };
    }
  }
}

function errorResponse(
  code: AgentErrorData["code"],
  response: string
): AgentResponse<AgentErrorData> {
  return {
    intent: "unknown",
    tool: null,
    response,
    data: { code },
  };
}
