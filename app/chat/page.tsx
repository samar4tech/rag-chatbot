"use client";
import { Fragment, useState } from "react";
import { useChat } from "@ai-sdk/react";
import {
  PromptInput,
  PromptInputActionAddAttachments,
  PromptInputActionMenu,
  PromptInputActionMenuContent,
  PromptInputActionMenuTrigger,
  PromptInputAttachment,
  PromptInputAttachments,
  PromptInputBody,
  PromptInputButton,
  type PromptInputMessage,
  PromptInputModelSelect,
  PromptInputModelSelectContent,
  PromptInputModelSelectItem,
  PromptInputModelSelectTrigger,
  PromptInputModelSelectValue,
  PromptInputSpeechButton,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import { Response } from "@/components/ai-elements/response";
import {
  Message,
  MessageAvatar,
  MessageContent,
} from "@/components/ai-elements/message";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Loader } from "@/components/ai-elements/loader";
import React from "react";

const page = () => {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();

  const handleSubmit = (message: PromptInputMessage) => {
    if (!message.text) return;
    sendMessage({ text: message.text });
    setInput("");
  };
  return (
    <div className="max-w-4xl mx-auto p-6 relative size-full h-[calc(100vh-5rem)]">
      <div className="flex flex-col  h-full">
        <Conversation className="h-full">
          <ConversationContent>
            {messages?.map((message) => (
              <div key={message.id}>
                {message.parts.map((elem, index) => {
                  switch (elem.type) {
                    case "text":
                      return (
                        <Fragment key={`${message.id}=${index}`}>
                          <Message from={message.role}>
                            <MessageContent>
                              <Response>{elem.text}</Response>
                            </MessageContent>
                          </Message>
                        </Fragment>
                      );
                    default:
                      null;
                  }
                })}
              </div>
            ))}
            {status == "submitted" || (status === "streaming" && <Loader />)}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
        <PromptInput onSubmit={handleSubmit} className="mt-4 py-5">
          <PromptInputBody className="py-5">
            <PromptInputTextarea
              className="py-5"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </PromptInputBody>
          <PromptInputTools>
            <PromptInputSubmit />
          </PromptInputTools>
        </PromptInput>
      </div>
    </div>
  );
};

export default page;
