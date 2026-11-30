"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

type Message = { role: "user" | "assistant"; content: string };

const MODELS = [
  { id: "qwen/qwen3.8-27b", name: "Qwen 3.8 27B (Ultra Fast)" },
  { id: "openai/gpt-oss-20b", name: "GPT-OSS 20B (Reasoning)" },
  { id: "openai/gpt-oss-120b", name: "GPT-OSS 120B (High Capacity)" },
  { id: "allam-2-7b", name: "Allam 2 7B" },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [model, setModel] = useState(MODELS[0].id);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function send() {
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: "user", content: input.trim() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setLoading(true);

    // Add empty assistant message placeholder
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, model }),
      });

      if (!res.ok) {
        let errorMsg = "Error: Could not reach Groq API.";
        try {
          const errData = await res.json();
          if (errData?.error) errorMsg = `Error: ${errData.error}`;
        } catch {
          // keep fallback errorMsg
        }
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: "assistant", content: errorMsg };
          return copy;
        });
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) {
        throw new Error("No readable stream received.");
      }

      const decoder = new TextDecoder();
      let full = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: "assistant", content: full };
          return copy;
        });
      }
    } catch (err: any) {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content: `⚠️ Error: ${err?.message || "Failed to generate response."}`,
        };
        return copy;
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-gray-200">
      {/* Header */}
      <header className="border-b border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm hover:bg-orange-600 transition"
          >
            G
          </Link>
          <span className="text-white font-semibold">GroqCloud Chat</span>
        </div>

        {/* Model selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-gray-400 hidden sm:inline">Model:</label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="bg-gray-900 border border-gray-700 text-gray-300 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-orange-500"
          >
            {MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="text-xs text-gray-400 hover:text-white border border-gray-800 hover:border-gray-700 px-2.5 py-1.5 rounded-lg transition"
            >
              Clear
            </button>
          )}
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 max-w-3xl mx-auto w-full">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-20">
            <div className="text-4xl mb-3">⚡</div>
            <p className="text-white font-medium">Start chatting with Groq AI</p>
            <p className="text-sm mt-1 text-gray-400">
              Select a model above and type your question below.
            </p>
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xl px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed shadow-sm ${
                m.role === "user"
                  ? "bg-orange-500 text-white rounded-br-sm"
                  : "bg-gray-900 border border-gray-800 text-gray-200 rounded-bl-sm"
              }`}
            >
              {m.content || (loading && i === messages.length - 1 ? (
                <span className="inline-block animate-pulse">Thinking... ▍</span>
              ) : "")}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input Form */}
      <div className="border-t border-gray-800 px-4 py-4 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
            placeholder="Type a message... (Press Enter to send)"
            disabled={loading}
            className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-200 outline-none focus:border-orange-500 transition placeholder:text-gray-500"
          />
          <button
            onClick={send}
            disabled={loading || !input.trim()}
            className="bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white px-5 py-3 rounded-xl font-semibold text-sm transition shrink-0"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}
