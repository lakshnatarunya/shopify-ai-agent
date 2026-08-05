import { NextResponse } from "next/server";
import { runCommerceAgent } from "@/app/lib/agent/agent";
import { GeminiServiceError } from "@/app/lib/agent/gemini";
import type {
  AgentConversationMessage,
  AgentErrorData,
  AgentRequest,
  AgentResponse,
} from "@/app/lib/agent/types";

export const runtime = "nodejs";

const MAX_HISTORY_MESSAGES = 20;
const MAX_HISTORY_MESSAGE_LENGTH = 2_000;

function invalidRequest(response: string) {
  return NextResponse.json<AgentResponse<AgentErrorData>>(
    {
      intent: "unknown",
      tool: null,
      response,
      data: { code: "INVALID_REQUEST" },
    },
    { status: 400 }
  );
}

function getErrorCode(response: AgentResponse): AgentErrorData["code"] | null {
  if (
    typeof response.data !== "object" ||
    response.data === null ||
    !("code" in response.data)
  ) {
    return null;
  }

  const code = response.data.code;
  return typeof code === "string"
    ? (code as AgentErrorData["code"])
    : null;
}

function parseHistory(value: unknown): AgentConversationMessage[] | null {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > MAX_HISTORY_MESSAGES) return null;

  const history: AgentConversationMessage[] = [];

  for (const item of value) {
    if (typeof item !== "object" || item === null) return null;

    const candidate = item as Record<string, unknown>;
    const role = candidate.role;
    const content =
      typeof candidate.content === "string" ? candidate.content.trim() : "";

    if (
      (role !== "user" && role !== "assistant") ||
      !content ||
      content.length > MAX_HISTORY_MESSAGE_LENGTH
    ) {
      return null;
    }

    history.push({ role, content });
  }

  const validSequence = history.every(
    (message, index) =>
      message.role === (index % 2 === 0 ? "user" : "assistant")
  );

  if (!validSequence) return null;

  return history;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return invalidRequest("The request body must be valid JSON.");
  }

  if (typeof body !== "object" || body === null) {
    return invalidRequest("The request must include customerId and message.");
  }

  const candidate = body as Partial<AgentRequest>;
  const customerId =
    typeof candidate.customerId === "string"
      ? candidate.customerId.trim()
      : "";
  const message =
    typeof candidate.message === "string" ? candidate.message.trim() : "";
  const history = parseHistory(
    (body as Record<string, unknown>).history
  );

  if (!customerId) {
    return invalidRequest("customerId is required.");
  }

  if (!message) {
    return invalidRequest("message is required.");
  }

  if (message.length > 1_000) {
    return invalidRequest("message must be 1,000 characters or fewer.");
  }

  if (history === null) {
    return invalidRequest(
      "history must contain at most 20 alternating user and assistant messages, beginning with a user message."
    );
  }

  try {
    const response = await runCommerceAgent({
      customerId,
      message,
      history,
    });
    const errorCode = getErrorCode(response);
    const status =
      errorCode === "CUSTOMER_NOT_FOUND"
        ? 404
        : errorCode === "INVALID_REQUEST"
          ? 400
          : 200;

    return NextResponse.json(response, { status });
  } catch (error) {
    if (error instanceof GeminiServiceError) {
      const configurationError =
        error.code === "MISSING_API_KEY" ||
        error.code === "MISSING_MODEL" ||
        error.code === "INVALID_MODEL";

      console.error(`Gemini request failed (${error.code}):`, error.message);

      return NextResponse.json<AgentResponse<AgentErrorData>>(
        {
          intent: "conversation",
          tool: null,
          response: error.message,
          data: {
            code: configurationError
              ? "GEMINI_CONFIGURATION_ERROR"
              : "GEMINI_API_ERROR",
          },
        },
        { status: configurationError ? 503 : 502 }
      );
    }

    console.error("Conversational agent execution failed:", error);

    return NextResponse.json<AgentResponse<AgentErrorData>>(
      {
        intent: "conversation",
        tool: null,
        response:
          "Aether couldn't complete that request. Please try again shortly.",
        data: { code: "GEMINI_API_ERROR" },
      },
      { status: 500 }
    );
  }
}
