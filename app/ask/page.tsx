"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ChatInput from "@/components/chat/ChatInput";
import PromptCard from "@/components/chat/PromptCard";
import ChatBubble from "@/components/chat/ChatBubble";
import StreamingText from "@/components/chat/StreamingText";
import Thinking from "@/components/chat/Thinking";
import AnalysisCard from "@/components/chat/AnalysisCard";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "Why did European margins drop last quarter?",
  "Compare Revenue vs COGS",
  "Show ARR trend",
  "Top Performing Regions",
];


export default function AskPage() {

  const [messages, setMessages] = useState<Message[]>([]);

  const [thinking, setThinking] = useState(false);

async function send(text: string) {
  setMessages((prev) => [
    ...prev,
    {
      role: "user",
      content: text,
    },
  ]);

  setThinking(true);

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      }
    );

    const data = await response.json();

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: data.answer,
      },
    ]);
  } catch (error) {
    console.error(error);
  }

  setThinking(false);
}

  return (

    <DashboardLayout>

      <div className="mx-auto flex h-[85vh] max-w-5xl flex-col">

        <div>

          <h1 className="text-5xl font-bold">

            Ask MetricMind

          </h1>

          <p className="mt-3 text-slate-400">

            Enterprise Semantic Intelligence powered by AI

          </p>

        </div>

        <div className="mt-8 flex-1 overflow-y-auto space-y-8">

          {messages.length === 0 && (

            <>

              <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 p-8">

                <h2 className="text-2xl font-semibold">

                  What would you like to analyze today?

                </h2>

                <p className="mt-2 text-slate-400">

                  Ask natural language questions about governed enterprise metrics.

                </p>

              </div>

              <div className="grid gap-5 md:grid-cols-2">

                {suggestions.map((item) => (

                  <PromptCard

                    key={item}

                    text={item}

                    onClick={() => send(item)}

                  />

                ))}

              </div>

            </>

          )}

          {messages.map((message, index) => (

            message.role === "assistant"

              ?

              <div
                key={index}
                className="rounded-3xl border border-slate-800 bg-[#111827] p-8"
              >

                <div className="space-y-8">

    <StreamingText
        text={message.content}
    />

    <AnalysisCard />

</div>

              </div>

              :

              <ChatBubble

                key={index}

                role="user"

                message={message.content}

              />

          ))}

          {thinking && (

            <Thinking />

          )}

        </div>

        <ChatInput

          onSend={send}

        />

      </div>

    </DashboardLayout>

  );

}