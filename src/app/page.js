"use client";
import { useState, useRef, useEffect } from "react";

const API = "http://localhost:5000" || "https://praaniji.onrender.com/";
const userId = "user_" + Date.now();

export default function BotMind() {
  const [activeTab, setActiveTab] = useState("train");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [intents, setIntents] = useState([]);
  const [intentsLoading, setIntentsLoading] = useState(false);
  const [tag, setTag] = useState("");
  const [pattern, setPattern] = useState("");
  const [response, setResponse] = useState("");
  const [toast, setToast] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setIsTyping(true);
    try {
      const r = await fetch(`${API}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, userId }),
      });
      const d = await r.json();
      setIsTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text: d.reply, tag: d.tag }]);
    } catch {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Server unreachable. Run: node server.js" },
      ]);
    }
  };

  const trainBot = async () => {
    if (!tag || !pattern || !response) {
      showToast("All fields required!", "error");
      return;
    }
    try {
      const r = await fetch(`${API}/train`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag, pattern, response }),
      });
      const d = await r.json();
      if (r.ok) {
        showToast("Bot trained! 🎉", "success");
        setPattern("");
        setResponse("");
      } else {
        showToast(d.error || "Failed", "error");
      }
    } catch {
      showToast("Server unreachable", "error");
    }
  };

  const loadIntents = async () => {
    setIntentsLoading(true);
    try {
      const r = await fetch(`${API}/intents`);
      const data = await r.json();
      setIntents(data);
    } catch {
      setIntents(null);
    }
    setIntentsLoading(false);
  };

  const deleteIntent = async (intentTag) => {
    if (!confirm(`Delete "${intentTag}"?`)) return;
    try {
      await fetch(`${API}/intents/${intentTag}`, { method: "DELETE" });
      loadIntents();
    } catch {
      alert("Could not delete.");
    }
  };

  useEffect(() => {
    if (activeTab === "intents") loadIntents();
  }, [activeTab]);

  return (
    <div className="flex h-screen w-full bg-[#0a0a0f] text-[#e8e8f0] font-mono overflow-hidden relative">
      {/* Ambient blobs */}
      <div className="fixed w-[500px] h-[500px] rounded-full bg-[#7c6aff] opacity-[0.07] blur-[80px] -top-36 -left-24 pointer-events-none z-0" />
      <div className="fixed w-[400px] h-[400px] rounded-full bg-[#ff6ab0] opacity-[0.07] blur-[80px] -bottom-24 -right-24 pointer-events-none z-0" />

      {/* ── SIDEBAR ── */}
      <aside className="relative z-10 w-80 min-w-[320px] bg-[#12121a] border-r border-[#2a2a3d] flex flex-col">
        {/* Header */}
        <div className="px-5 pt-6 pb-4 border-b border-[#2a2a3d]">
          <div
            className="text-xl font-black"
            style={{
              fontFamily: "Syne, sans-serif",
              background: "linear-gradient(135deg, #7c6aff, #ff6ab0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            BotMind
          </div>
          <div className="text-[10px] text-[#6b6b85] mt-0.5 tracking-widest uppercase">
            Train · Chat · Learn
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 px-3.5 py-2.5 border-b border-[#2a2a3d]">
          {["train", "intents"].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`flex-1 py-2 rounded-md text-[11px] uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                activeTab === t
                  ? "bg-[#7c6aff] border-[#7c6aff] text-white"
                  : "bg-transparent border-[#2a2a3d] text-[#6b6b85] hover:border-[#7c6aff] hover:text-[#7c6aff]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Train Panel */}
          {activeTab === "train" && (
            <div className="flex flex-col flex-1 overflow-hidden">
              <div className="flex flex-col gap-3 p-4">
                {[
                  { label: "Intent Tag", val: tag, set: setTag, placeholder: "e.g. greeting, joke", type: "input" },
                  { label: "Trigger Pattern", val: pattern, set: setPattern, placeholder: "e.g. tell me a joke", type: "input" },
                  { label: "Bot Response", val: response, set: setResponse, placeholder: "What the bot should reply…", type: "textarea" },
                ].map(({ label, val, set, placeholder, type }) => (
                  <div key={label}>
                    <label className="block text-[10px] text-[#6b6b85] uppercase tracking-widest mb-1.5">
                      {label}
                    </label>
                    {type === "input" ? (
                      <input
                        value={val}
                        onChange={(e) => set(e.target.value)}
                        placeholder={placeholder}
                        className="w-full bg-[#0a0a0f] border border-[#2a2a3d] text-[#e8e8f0] text-[13px] px-3 py-2.5 rounded-md outline-none focus:border-[#7c6aff] transition-colors placeholder:text-[#6b6b85] font-mono"
                      />
                    ) : (
                      <textarea
                        value={val}
                        onChange={(e) => set(e.target.value)}
                        placeholder={placeholder}
                        rows={3}
                        className="w-full bg-[#0a0a0f] border border-[#2a2a3d] text-[#e8e8f0] text-[13px] px-3 py-2.5 rounded-md outline-none focus:border-[#7c6aff] transition-colors placeholder:text-[#6b6b85] resize-none font-mono"
                      />
                    )}
                  </div>
                ))}

                <button
                  onClick={trainBot}
                  className="w-full py-3 rounded-md text-white text-[13px] font-bold tracking-wide cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
                  style={{
                    fontFamily: "Syne, sans-serif",
                    background: "linear-gradient(135deg, #7c6aff, #ff6ab0)",
                  }}
                >
                  ⚡ Train Bot
                </button>
              </div>

              {/* Toast */}
              {toast && (
                <div
                  className={`mx-4 px-3 py-2.5 rounded-md text-[12px] border ${
                    toast.type === "success"
                      ? "bg-[rgba(79,255,176,0.1)] border-[rgba(79,255,176,0.3)] text-[#4fffb0]"
                      : "bg-[rgba(255,80,80,0.1)] border-[rgba(255,80,80,0.3)] text-[#ff8080]"
                  }`}
                >
                  {toast.type === "success" ? "✓ " : "✗ "}
                  {toast.msg}
                </div>
              )}
            </div>
          )}

          {/* Intents Panel */}
          {activeTab === "intents" && (
            <div className="flex flex-col flex-1 overflow-hidden">
              <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-[#2a2a3d]">
                {intentsLoading ? (
                  <div className="text-[#6b6b85] text-[12px] text-center py-5">Loading…</div>
                ) : intents === null ? (
                  <div className="text-[#ff8080] text-[12px] text-center py-5">⚠️ Server unreachable</div>
                ) : intents.length === 0 ? (
                  <div className="text-[#6b6b85] text-[12px] text-center py-5">No intents yet</div>
                ) : (
                  intents.map((intent) => (
                    <div
                      key={intent.tag}
                      className="bg-[#1a1a26] border border-[#2a2a3d] rounded-lg p-3 relative hover:border-[#7c6aff] transition-colors"
                    >
                      <button
                        onClick={() => deleteIntent(intent.tag)}
                        className="absolute top-2.5 right-2.5 text-[#6b6b85] hover:text-[#ff8080] text-lg leading-none cursor-pointer bg-none border-none"
                      >
                        ×
                      </button>
                      <div
                        className="text-[11px] text-[#7c6aff] uppercase tracking-wider font-bold"
                        style={{ fontFamily: "Syne, sans-serif" }}
                      >
                        {intent.tag}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {intent.patterns.map((p) => (
                          <span
                            key={p}
                            className="px-2 py-0.5 rounded-full text-[10px] bg-[rgba(124,106,255,0.1)] border border-[rgba(124,106,255,0.2)] text-[#7c6aff]"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                      <div className="text-[10px] text-[#6b6b85] mt-1.5">
                        {intent.responses.length} response(s)
                      </div>
                    </div>
                  ))
                )}
              </div>
              <button
                onClick={loadIntents}
                className="mx-3.5 my-2.5 py-2.5 bg-transparent border border-[#2a2a3d] text-[#6b6b85] text-[11px] uppercase tracking-wider rounded-md hover:border-[#7c6aff] hover:text-[#7c6aff] transition-all cursor-pointer"
              >
                ↻ Refresh Intents
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* ── CHAT AREA ── */}
      <main className="relative z-10 flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-[18px] border-b border-[#2a2a3d]">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-[17px] flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" }}
          >
            🤖
          </div>
          <div>
            <div className="text-[15px] font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
              Jatin's Bot
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-[#4fffb0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4fffb0] animate-pulse" />
              Online Hoon <span>Par Sirf Aapke Liye</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-3.5">
          {messages.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center gap-2.5 text-[#6b6b85] h-full">
              <div className="text-5xl opacity-25">💬</div>
              <div className="text-[13px]" style={{ fontFamily: "Syne, sans-serif" }}>
                Start a conversation
              </div>
              <div className="text-[11px]">Train intents from the sidebar →</div>
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-2.5 max-w-[74%] animate-[slideUp_0.22s_ease] ${
                m.role === "user" ? "self-end flex-row-reverse" : "self-start"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] flex-shrink-0 ${
                  m.role === "bot"
                    ? ""
                    : "bg-[#1a1a26] border border-[#2a2a3d]"
                }`}
                style={
                  m.role === "bot"
                    ? { background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" }
                    : {}
                }
              >
                {m.role === "bot" ? "🤖" : "🧑"}
              </div>
              <div>
                <div
                  className={`px-4 py-3 rounded-[13px] text-[14px] leading-relaxed ${
                    m.role === "bot"
                      ? "bg-[#1a1a26] border border-[#2a2a3d] rounded-bl-[4px]"
                      : "bg-[#7c6aff] text-white rounded-br-[4px]"
                  }`}
                >
                  {m.text}
                </div>
                {m.tag && (
                  <div className="text-[9px] text-[#6b6b85] uppercase tracking-widest mt-1 px-1">
                    intent: {m.tag}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-2.5 self-start animate-[slideUp_0.22s_ease]">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" }}
              >
                🤖
              </div>
              <div className="bg-[#1a1a26] border border-[#2a2a3d] rounded-[13px] rounded-bl-[4px] px-4 py-3 flex gap-1 items-center">
                {[0, 0.2, 0.4].map((delay, i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-[#7c6aff] animate-bounce"
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-6 py-3.5 border-t border-[#2a2a3d]">
          <div className="flex gap-2.5 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 110) + "px";
              }}
              onKeyDown={handleKey}
              rows={1}
              placeholder="Type a message…"
              className="flex-1 bg-[#1a1a26] border border-[#2a2a3d] text-[#e8e8f0] text-[14px] px-4 py-3 rounded-[10px] outline-none focus:border-[#7c6aff] transition-colors resize-none max-h-[110px] leading-relaxed placeholder:text-[#6b6b85] font-mono"
            />
            <button
              onClick={sendMessage}
              className="w-11 h-11 rounded-[10px] flex items-center justify-center text-white flex-shrink-0 hover:opacity-90 active:scale-95 transition-all cursor-pointer"
              style={{ background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" }}
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <div className="text-[10px] text-[#6b6b85] mt-1.5">
            Enter to send · Shift+Enter new line
          </div>
        </div>
      </main>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(7px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}