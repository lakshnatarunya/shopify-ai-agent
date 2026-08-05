export type AgentIntent =
  | "conversation"
  | "product-search"
  | "product-detail"
  | "compare"
  | "latest-order"
  | "order-history"
  | "wishlist"
  | "reviews"
  | "faq"
  | "recommendation"
  | "unknown";

export type AgentTool =
  | "products.search"
  | "products.get"
  | "products.compare"
  | "orders.latest"
  | "orders.history"
  | "wishlist.get"
  | "reviews.get"
  | "faq.search"
  | "recommendations.get";

export type AgentRequest = {
  customerId: string;
  message: string;
  history?: AgentConversationMessage[];
};

export type AgentConversationMessage = {
  role: "user" | "assistant";
  content: string;
};

export type AgentResponse<TData = unknown> = {
  intent: AgentIntent;
  tool: AgentTool | null;
  response: string;
  data: TData;
};

export type AgentErrorData = {
  code:
    | "INVALID_REQUEST"
    | "CUSTOMER_NOT_FOUND"
    | "GEMINI_CONFIGURATION_ERROR"
    | "GEMINI_API_ERROR"
    | "TOOL_ERROR"
    | "UNSUPPORTED_INTENT";
};

export type ProductResult = {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  brand: string | null;
  price: string;
  inventory: number;
  imageUrl: string | null;
  rating: number;
  category: {
    id: string;
    name: string;
  };
};

export type OrderItemResult = {
  id: string;
  quantity: number;
  price: string;
  product: ProductResult;
};

export type OrderResult = {
  id: string;
  orderNumber: string;
  totalAmount: string;
  orderStatus: string;
  paymentStatus: string;
  trackingNumber: string | null;
  shippingAddress: string | null;
  orderedAt: string;
  items: OrderItemResult[];
};

export type WishlistResult = {
  id: string;
  createdAt: string;
  product: ProductResult;
};

export type ReviewResult = {
  id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  createdAt: string;
  product: Pick<ProductResult, "id" | "sku" | "name" | "brand" | "imageUrl">;
};

export type FAQResult = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

export type RecommendationResult = {
  products: ProductResult[];
  basedOn: {
    categoryIds: string[];
    categories: string[];
    purchaseCount: number;
    wishlistCount: number;
  };
};

export type DetectedIntent = {
  intent: AgentIntent;
  tool: AgentTool | null;
  searchQuery?: string;
  productReference?: string;
  comparisonTerms?: string[];
  maxPrice?: number;
};
