
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: input },
    ]);

    setInput("");
  };

  return (
    <div className="flex h-screen bg-[#212121] text-white">

      {/* Sidebar */}
      <aside className="hidden w-64 flex-col bg-[#171717] p-4 md:flex">
        <h1 className="mb-8 text-xl font-bold">
          ChatGPT
        </h1>

        <button
          onClick={() => setMessages([])}
          className="mb-6 rounded-lg border border-gray-600 p-3 text-left hover:bg-gray-700"
        >
          + New Chat
        </button>

        <p className="mb-3 text-xs text-gray-400">
          Recent
        </p>

        <div className="space-y-2 text-sm">
          <button className="w-full rounded-lg p-2 text-left hover:bg-gray-700">
            Previous conversation
          </button>
          <button className="w-full rounded-lg p-2 text-left hover:bg-gray-700">
            Learning React
          </button>
          <button className="w-full rounded-lg p-2 text-left hover:bg-gray-700">
            Project ideas
          </button>
          <button className="w-full rounded-lg p-2 text-left hover:bg-gray-700">
            To Skibidi or not to skibidi?
          </button>
        </div>

        <div className="mt-auto border-t border-gray-700 pt-4 text-sm text-gray-400">
          User Account
        </div>
      </aside>

      {/* Main Chat */}
      <main className="flex flex-1 flex-col">

        {/* Header */}
        <header className="flex h-14 items-center border-b border-gray-700 px-6">
          <h2 className="font-medium">New Chat</h2>
        </header>

        {/* Messages */}
        <div className="flex flex-1 flex-col overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex flex-1 items-center justify-center">
              <h1 className="text-3xl font-semibold">
                It's Prompting time!!!🔥🔥🔥
              </h1>
            </div>
          ) : (
            <div className="mx-auto w-full max-w-3xl space-y-8 px-6 py-8">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className="flex gap-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-600 text-sm">
                    {message.role === "user" ? "U" : "AI"}
                  </div>

                  <div className="pt-1 leading-7">
                    {message.content}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="px-4 pb-6">
          <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-gray-600 bg-[#303030] p-3">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Message ChatGPT..."
              className="flex-1 bg-transparent px-2 text-white outline-none placeholder:text-gray-400"
            />

            <button
              onClick={sendMessage}
              className="rounded-xl bg-white px-4 py-2 font-medium text-black hover:bg-gray-300"
            >
              ↑
            </button>
          </div>

          <p className="mt-3 text-center text-xs text-gray-500">
            ChatGPT cannot make mistakes. Trust The Plan Lil Bro.😎
          </p>
        </div>

      </main>
    </div>
  );
}
