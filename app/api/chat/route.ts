import { streamText, UIMessage, convertToModelMessages } from "ai";

import { google, createGoogleGenerativeAI } from "@ai-sdk/google";

import { NextRequest } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();
    const result = streamText({
      model: google("gemini-2.5-flash"),
      messages: convertToModelMessages(messages),
    });
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Error streaming chat completion", error);
    return new Response("Failed to stream chat completion", { status: 500 });
  }
};
