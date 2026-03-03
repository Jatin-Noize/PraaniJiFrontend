// "use client";
// import { useState, useRef, useEffect } from "react";

// const API = "http://localhost:5000" || "https://praaniji.onrender.com/";
// const userId = "user_" + Date.now();

// export default function BotMind() {
//   const [activeTab, setActiveTab] = useState("train");
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [isTyping, setIsTyping] = useState(false);
//   const [intents, setIntents] = useState([]);
//   const [intentsLoading, setIntentsLoading] = useState(false);
//   const [tag, setTag] = useState("");
//   const [pattern, setPattern] = useState("");
//   const [response, setResponse] = useState("");
//   const [toast, setToast] = useState(null);
//   const messagesEndRef = useRef(null);
//   const inputRef = useRef(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, isTyping]);

//   const showToast = (msg, type) => {
//     setToast({ msg, type });
//     setTimeout(() => setToast(null), 3000);
//   };

//   const handleKey = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   const sendMessage = async () => {
//     const text = input.trim();
//     if (!text) return;
//     setMessages((prev) => [...prev, { role: "user", text }]);
//     setInput("");
//     setIsTyping(true);
//     try {
//       const r = await fetch(`${API}/chat`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message: text, userId }),
//       });
//       const d = await r.json();
//       setIsTyping(false);
//       setMessages((prev) => [...prev, { role: "bot", text: d.reply, tag: d.tag }]);
//     } catch {
//       setIsTyping(false);
//       setMessages((prev) => [
//         ...prev,
//         { role: "bot", text: "⚠️ Server unreachable. Run: node server.js" },
//       ]);
//     }
//   };

//   const trainBot = async () => {
//     if (!tag || !pattern || !response) {
//       showToast("All fields required!", "error");
//       return;
//     }
//     try {
//       const r = await fetch(`${API}/train`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ tag, pattern, response }),
//       });
//       const d = await r.json();
//       if (r.ok) {
//         showToast("Bot trained! 🎉", "success");
//         setPattern("");
//         setResponse("");
//       } else {
//         showToast(d.error || "Failed", "error");
//       }
//     } catch {
//       showToast("Server unreachable", "error");
//     }
//   };

//   const loadIntents = async () => {
//     setIntentsLoading(true);
//     try {
//       const r = await fetch(`${API}/intents`);
//       const data = await r.json();
//       setIntents(data);
//     } catch {
//       setIntents(null);
//     }
//     setIntentsLoading(false);
//   };

//   const deleteIntent = async (intentTag) => {
//     if (!confirm(`Delete "${intentTag}"?`)) return;
//     try {
//       await fetch(`${API}/intents/${intentTag}`, { method: "DELETE" });
//       loadIntents();
//     } catch {
//       alert("Could not delete.");
//     }
//   };

//   useEffect(() => {
//     if (activeTab === "intents") loadIntents();
//   }, [activeTab]);

//   return (
//     <div className="flex h-screen w-full bg-[#0a0a0f] text-[#e8e8f0] font-mono overflow-hidden relative">
//       {/* Ambient blobs */}
//       <div className="fixed w-[500px] h-[500px] rounded-full bg-[#7c6aff] opacity-[0.07] blur-[80px] -top-36 -left-24 pointer-events-none z-0" />
//       <div className="fixed w-[400px] h-[400px] rounded-full bg-[#ff6ab0] opacity-[0.07] blur-[80px] -bottom-24 -right-24 pointer-events-none z-0" />

//       {/* ── SIDEBAR ── */}
//       <aside className="relative z-10 w-80 min-w-[320px] bg-[#12121a] border-r border-[#2a2a3d] flex flex-col">
//         {/* Header */}
//         <div className="px-5 pt-6 pb-4 border-b border-[#2a2a3d]">
//           <div
//             className="text-xl font-black"
//             style={{
//               fontFamily: "Syne, sans-serif",
//               background: "linear-gradient(135deg, #7c6aff, #ff6ab0)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//             }}
//           >
//             BotMind
//           </div>
//           <div className="text-[10px] text-[#6b6b85] mt-0.5 tracking-widest uppercase">
//             Train · Chat · Learn
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-1.5 px-3.5 py-2.5 border-b border-[#2a2a3d]">
//           {["train", "intents"].map((t) => (
//             <button
//               key={t}
//               onClick={() => setActiveTab(t)}
//               className={`flex-1 py-2 rounded-md text-[11px] uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
//                 activeTab === t
//                   ? "bg-[#7c6aff] border-[#7c6aff] text-white"
//                   : "bg-transparent border-[#2a2a3d] text-[#6b6b85] hover:border-[#7c6aff] hover:text-[#7c6aff]"
//               }`}
//             >
//               {t}
//             </button>
//           ))}
//         </div>

//         {/* Tab content */}
//         <div className="flex-1 overflow-hidden flex flex-col">
//           {/* Train Panel */}
//           {activeTab === "train" && (
//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="flex flex-col gap-3 p-4">
//                 {[
//                   { label: "Intent Tag", val: tag, set: setTag, placeholder: "e.g. greeting, joke", type: "input" },
//                   { label: "Trigger Pattern", val: pattern, set: setPattern, placeholder: "e.g. tell me a joke", type: "input" },
//                   { label: "Bot Response", val: response, set: setResponse, placeholder: "What the bot should reply…", type: "textarea" },
//                 ].map(({ label, val, set, placeholder, type }) => (
//                   <div key={label}>
//                     <label className="block text-[10px] text-[#6b6b85] uppercase tracking-widest mb-1.5">
//                       {label}
//                     </label>
//                     {type === "input" ? (
//                       <input
//                         value={val}
//                         onChange={(e) => set(e.target.value)}
//                         placeholder={placeholder}
//                         className="w-full bg-[#0a0a0f] border border-[#2a2a3d] text-[#e8e8f0] text-[13px] px-3 py-2.5 rounded-md outline-none focus:border-[#7c6aff] transition-colors placeholder:text-[#6b6b85] font-mono"
//                       />
//                     ) : (
//                       <textarea
//                         value={val}
//                         onChange={(e) => set(e.target.value)}
//                         placeholder={placeholder}
//                         rows={3}
//                         className="w-full bg-[#0a0a0f] border border-[#2a2a3d] text-[#e8e8f0] text-[13px] px-3 py-2.5 rounded-md outline-none focus:border-[#7c6aff] transition-colors placeholder:text-[#6b6b85] resize-none font-mono"
//                       />
//                     )}
//                   </div>
//                 ))}

//                 <button
//                   onClick={trainBot}
//                   className="w-full py-3 rounded-md text-white text-[13px] font-bold tracking-wide cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
//                   style={{
//                     fontFamily: "Syne, sans-serif",
//                     background: "linear-gradient(135deg, #7c6aff, #ff6ab0)",
//                   }}
//                 >
//                   ⚡ Train Bot
//                 </button>
//               </div>

//               {/* Toast */}
//               {toast && (
//                 <div
//                   className={`mx-4 px-3 py-2.5 rounded-md text-[12px] border ${
//                     toast.type === "success"
//                       ? "bg-[rgba(79,255,176,0.1)] border-[rgba(79,255,176,0.3)] text-[#4fffb0]"
//                       : "bg-[rgba(255,80,80,0.1)] border-[rgba(255,80,80,0.3)] text-[#ff8080]"
//                   }`}
//                 >
//                   {toast.type === "success" ? "✓ " : "✗ "}
//                   {toast.msg}
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Intents Panel */}
//           {activeTab === "intents" && (
//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-[#2a2a3d]">
//                 {intentsLoading ? (
//                   <div className="text-[#6b6b85] text-[12px] text-center py-5">Loading…</div>
//                 ) : intents === null ? (
//                   <div className="text-[#ff8080] text-[12px] text-center py-5">⚠️ Server unreachable</div>
//                 ) : intents.length === 0 ? (
//                   <div className="text-[#6b6b85] text-[12px] text-center py-5">No intents yet</div>
//                 ) : (
//                   intents.map((intent) => (
//                     <div
//                       key={intent.tag}
//                       className="bg-[#1a1a26] border border-[#2a2a3d] rounded-lg p-3 relative hover:border-[#7c6aff] transition-colors"
//                     >
//                       <button
//                         onClick={() => deleteIntent(intent.tag)}
//                         className="absolute top-2.5 right-2.5 text-[#6b6b85] hover:text-[#ff8080] text-lg leading-none cursor-pointer bg-none border-none"
//                       >
//                         ×
//                       </button>
//                       <div
//                         className="text-[11px] text-[#7c6aff] uppercase tracking-wider font-bold"
//                         style={{ fontFamily: "Syne, sans-serif" }}
//                       >
//                         {intent.tag}
//                       </div>
//                       <div className="flex flex-wrap gap-1 mt-1.5">
//                         {intent.patterns.map((p) => (
//                           <span
//                             key={p}
//                             className="px-2 py-0.5 rounded-full text-[10px] bg-[rgba(124,106,255,0.1)] border border-[rgba(124,106,255,0.2)] text-[#7c6aff]"
//                           >
//                             {p}
//                           </span>
//                         ))}
//                       </div>
//                       <div className="text-[10px] text-[#6b6b85] mt-1.5">
//                         {intent.responses.length} response(s)
//                       </div>
//                     </div>
//                   ))
//                 )}
//               </div>
//               <button
//                 onClick={loadIntents}
//                 className="mx-3.5 my-2.5 py-2.5 bg-transparent border border-[#2a2a3d] text-[#6b6b85] text-[11px] uppercase tracking-wider rounded-md hover:border-[#7c6aff] hover:text-[#7c6aff] transition-all cursor-pointer"
//               >
//                 ↻ Refresh Intents
//               </button>
//             </div>
//           )}
//         </div>
//       </aside>

//       {/* ── CHAT AREA ── */}
//       <main className="relative z-10 flex-1 flex flex-col overflow-hidden">
//         {/* Header */}
//         <div className="flex items-center gap-3 px-6 py-[18px] border-b border-[#2a2a3d]">
//           <div
//             className="w-9 h-9 rounded-full flex items-center justify-center text-[17px] flex-shrink-0"
//             style={{ background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" }}
//           >
//             🤖
//           </div>
//           <div>
//             <div className="text-[15px] font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
//               Jatin's Bot
//             </div>
//             <div className="flex items-center gap-1.5 text-[10px] text-[#4fffb0]">
//               <span className="w-1.5 h-1.5 rounded-full bg-[#4fffb0] animate-pulse" />
//               Online Hoon <span>Par Sirf Aapke Liye</span>
//             </div>
//           </div>
//         </div>

//         {/* Messages */}
//         <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-3.5">
//           {messages.length === 0 && (
//             <div className="flex-1 flex flex-col items-center justify-center gap-2.5 text-[#6b6b85] h-full">
//               <div className="text-5xl opacity-25">💬</div>
//               <div className="text-[13px]" style={{ fontFamily: "Syne, sans-serif" }}>
//                 Start a conversation
//               </div>
//               <div className="text-[11px]">Train intents from the sidebar →</div>
//             </div>
//           )}

//           {messages.map((m, i) => (
//             <div
//               key={i}
//               className={`flex gap-2.5 max-w-[74%] animate-[slideUp_0.22s_ease] ${
//                 m.role === "user" ? "self-end flex-row-reverse" : "self-start"
//               }`}
//             >
//               <div
//                 className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] flex-shrink-0 ${
//                   m.role === "bot"
//                     ? ""
//                     : "bg-[#1a1a26] border border-[#2a2a3d]"
//                 }`}
//                 style={
//                   m.role === "bot"
//                     ? { background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" }
//                     : {}
//                 }
//               >
//                 {m.role === "bot" ? "🤖" : "🧑"}
//               </div>
//               <div>
//                 <div
//                   className={`px-4 py-3 rounded-[13px] text-[14px] leading-relaxed ${
//                     m.role === "bot"
//                       ? "bg-[#1a1a26] border border-[#2a2a3d] rounded-bl-[4px]"
//                       : "bg-[#7c6aff] text-white rounded-br-[4px]"
//                   }`}
//                 >
//                   {m.text}
//                 </div>
//                 {m.tag && (
//                   <div className="text-[9px] text-[#6b6b85] uppercase tracking-widest mt-1 px-1">
//                     intent: {m.tag}
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))}

//           {/* Typing indicator */}
//           {isTyping && (
//             <div className="flex gap-2.5 self-start animate-[slideUp_0.22s_ease]">
//               <div
//                 className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] flex-shrink-0"
//                 style={{ background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" }}
//               >
//                 🤖
//               </div>
//               <div className="bg-[#1a1a26] border border-[#2a2a3d] rounded-[13px] rounded-bl-[4px] px-4 py-3 flex gap-1 items-center">
//                 {[0, 0.2, 0.4].map((delay, i) => (
//                   <span
//                     key={i}
//                     className="w-1.5 h-1.5 rounded-full bg-[#7c6aff] animate-bounce"
//                     style={{ animationDelay: `${delay}s` }}
//                   />
//                 ))}
//               </div>
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input */}
//         <div className="px-6 py-3.5 border-t border-[#2a2a3d]">
//           <div className="flex gap-2.5 items-end">
//             <textarea
//               ref={inputRef}
//               value={input}
//               onChange={(e) => {
//                 setInput(e.target.value);
//                 e.target.style.height = "auto";
//                 e.target.style.height = Math.min(e.target.scrollHeight, 110) + "px";
//               }}
//               onKeyDown={handleKey}
//               rows={1}
//               placeholder="Type a message…"
//               className="flex-1 bg-[#1a1a26] border border-[#2a2a3d] text-[#e8e8f0] text-[14px] px-4 py-3 rounded-[10px] outline-none focus:border-[#7c6aff] transition-colors resize-none max-h-[110px] leading-relaxed placeholder:text-[#6b6b85] font-mono"
//             />
//             <button
//               onClick={sendMessage}
//               className="w-11 h-11 rounded-[10px] flex items-center justify-center text-white flex-shrink-0 hover:opacity-90 active:scale-95 transition-all cursor-pointer"
//               style={{ background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" }}
//             >
//               <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                 <line x1="22" y1="2" x2="11" y2="13" />
//                 <polygon points="22 2 15 22 11 13 2 9 22 2" />
//               </svg>
//             </button>
//           </div>
//           <div className="text-[10px] text-[#6b6b85] mt-1.5">
//             Enter to send · Shift+Enter new line
//           </div>
//         </div>
//       </main>

//       <style>{`
//         @keyframes slideUp {
//           from { opacity: 0; transform: translateY(7px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>
//     </div>
//   );
// }



"use client";
import { useState, useRef, useEffect } from "react";

const API = "http://localhost:5000" || "https://praaniji.onrender.com";
const userId = "user_" + Date.now();

const TRAIN_IDLE = null;
const TRAIN_AWAIT_RESPONSE = "await_response";
const TRAIN_AWAIT_TAG = "await_tag";
const TRAIN_AWAIT_CONFIRM = "await_confirm";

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
  const [trainFlow, setTrainFlow] = useState(TRAIN_IDLE);
  const [pendingTrain, setPendingTrain] = useState({ pattern: "", response: "", tag: "" });
  // Mobile: "chat" | "sidebar"
  const [mobileView, setMobileView] = useState("chat");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const pushMsg = (text, role, meta = {}) =>
    setMessages((prev) => [...prev, { role, text, ...meta }]);

  const handleTrainFlow = async (text) => {
    if (trainFlow === TRAIN_AWAIT_RESPONSE) {
      setPendingTrain((p) => ({ ...p, response: text }));
      setTrainFlow(TRAIN_AWAIT_TAG);
      pushMsg(text, "user");
      setTimeout(() => pushMsg(`Got it! Now give this a tag — something short like "greeting", "mood_sad", "coding_help".`, "bot", { trainStep: true }), 400);
      return true;
    }
    if (trainFlow === TRAIN_AWAIT_TAG) {
      const cleanTag = text.toLowerCase().trim().replace(/\s+/g, "_");
      setPendingTrain((p) => ({ ...p, tag: cleanTag }));
      setTrainFlow(TRAIN_AWAIT_CONFIRM);
      pushMsg(text, "user");
      setTimeout(() => pushMsg(
        `Perfect! Confirm:\n\n📥 Pattern: "${pendingTrain.pattern}"\n💬 Response: "${pendingTrain.response}"\n🏷️ Tag: "${cleanTag}"\n\nSave this? (yes / no)`,
        "bot", { trainStep: true }
      ), 400);
      return true;
    }
    if (trainFlow === TRAIN_AWAIT_CONFIRM) {
      pushMsg(text, "user");
      const ans = text.toLowerCase().trim();
      if (["yes","haan","y","ok","sure","yep","ha"].includes(ans)) {
        setTrainFlow(TRAIN_IDLE);
        setIsTyping(true);
        try {
          const r = await fetch(`${API}/train`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ tag: pendingTrain.tag, pattern: pendingTrain.pattern, response: pendingTrain.response }),
          });
          setIsTyping(false);
          pushMsg(r.ok ? `✅ Learned! I'll now respond to "${pendingTrain.pattern}" 🎉` : "⚠️ Couldn't save. Try again.", "bot", { trainStep: true });
        } catch {
          setIsTyping(false);
          pushMsg("⚠️ Server unreachable.", "bot", { trainStep: true });
        }
        setPendingTrain({ pattern: "", response: "", tag: "" });
      } else if (["no","nahi","n","nope","cancel"].includes(ans)) {
        setTrainFlow(TRAIN_IDLE);
        setPendingTrain({ pattern: "", response: "", tag: "" });
        pushMsg("Cancelled! Just keep chatting 💙", "bot", { trainStep: true });
      } else {
        pushMsg(`Say "yes" to save or "no" to cancel 😊`, "bot", { trainStep: true });
      }
      return true;
    }
    return false;
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    if (inputRef.current) inputRef.current.style.height = "auto";
    if (trainFlow !== TRAIN_IDLE) { await handleTrainFlow(text); return; }
    pushMsg(text, "user");
    setIsTyping(true);
    try {
      const r = await fetch(`${API}/chat`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, userId }),
      });
      const d = await r.json();
      setIsTyping(false);
      pushMsg(d.reply, "bot", { tag: d.tag });
      if (!d.matched) {
        setTimeout(() => pushMsg(
          `Hmm, I didn't get that. Teach me how to respond to "${text}"? 🧠`,
          "bot", { isTrainPrompt: true, originalMsg: text }
        ), 600);
      }
    } catch {
      setIsTyping(false);
      pushMsg("⚠️ Server unreachable. Run: node server.js", "bot");
    }
  };

  const startTrainFromChat = (originalMsg) => {
    setPendingTrain({ pattern: originalMsg, response: "", tag: "" });
    setTrainFlow(TRAIN_AWAIT_RESPONSE);
    pushMsg(`Great! What should I reply when someone says "${originalMsg}"?`, "bot", { trainStep: true });
  };

  const skipTraining = () => {
    setTrainFlow(TRAIN_IDLE);
    pushMsg("No worries! Keep chatting 💙", "bot", { trainStep: true });
  };

  const trainBot = async () => {
    if (!tag || !pattern || !response) { showToast("All fields required!", "error"); return; }
    try {
      const r = await fetch(`${API}/train`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag, pattern, response }),
      });
      const d = await r.json();
      if (r.ok) { showToast("Bot trained! 🎉", "success"); setPattern(""); setResponse(""); }
      else showToast(d.error || "Failed", "error");
    } catch { showToast("Server unreachable", "error"); }
  };

  const loadIntents = async () => {
    setIntentsLoading(true);
    try { const r = await fetch(`${API}/intents`); setIntents(await r.json()); }
    catch { setIntents(null); }
    setIntentsLoading(false);
  };

  const deleteIntent = async (intentTag) => {
    if (!confirm(`Delete "${intentTag}"?`)) return;
    try { await fetch(`${API}/intents/${intentTag}`, { method: "DELETE" }); loadIntents(); }
    catch { alert("Could not delete."); }
  };

  useEffect(() => { if (activeTab === "intents") loadIntents(); }, [activeTab]);

  const grad = { background: "linear-gradient(135deg, #7c6aff, #ff6ab0)" };

  // ── Reusable pieces ──────────────────────────────────────
  const SidebarContent = () => (
    <>
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-[#2a2a3d] flex items-center justify-between">
        <div>
          <div className="text-xl font-black" style={{ fontFamily:"Syne,sans-serif", ...grad, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>BotMind</div>
          <div className="text-[10px] text-[#6b6b85] tracking-widest uppercase mt-0.5">Train · Chat · Learn</div>
        </div>
        {/* Close button — mobile only */}
        <button onClick={() => setSidebarOpen(false)}
          className="lg:hidden w-8 h-8 flex items-center justify-center rounded-md border border-[#2a2a3d] text-[#6b6b85] hover:text-white hover:border-[#7c6aff] transition-all text-lg">
          ✕
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 px-3.5 py-2.5 border-b border-[#2a2a3d]">
        {["train","intents"].map((t) => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`flex-1 py-2 rounded-md text-[11px] uppercase tracking-wider border transition-all cursor-pointer ${
              activeTab===t ? "bg-[#7c6aff] border-[#7c6aff] text-white" : "bg-transparent border-[#2a2a3d] text-[#6b6b85] hover:border-[#7c6aff] hover:text-[#7c6aff]"
            }`}>{t}</button>
        ))}
      </div>

      {/* Tab bodies */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {activeTab === "train" && (
          <div className="flex flex-col flex-1 overflow-y-auto">
            <div className="flex flex-col gap-3 p-4">
              {[
                { label:"Intent Tag", val:tag, set:setTag, placeholder:"e.g. greeting, joke", type:"input" },
                { label:"Trigger Pattern", val:pattern, set:setPattern, placeholder:"e.g. tell me a joke", type:"input" },
                { label:"Bot Response", val:response, set:setResponse, placeholder:"What the bot should reply…", type:"textarea" },
              ].map(({ label,val,set,placeholder,type }) => (
                <div key={label}>
                  <label className="block text-[10px] text-[#6b6b85] uppercase tracking-widest mb-1.5">{label}</label>
                  {type==="input"
                    ? <input value={val} onChange={e=>set(e.target.value)} placeholder={placeholder}
                        className="w-full bg-[#0a0a0f] border border-[#2a2a3d] text-[#e8e8f0] text-[13px] px-3 py-2.5 rounded-md outline-none focus:border-[#7c6aff] transition-colors placeholder:text-[#6b6b85] font-mono" />
                    : <textarea value={val} onChange={e=>set(e.target.value)} placeholder={placeholder} rows={3}
                        className="w-full bg-[#0a0a0f] border border-[#2a2a3d] text-[#e8e8f0] text-[13px] px-3 py-2.5 rounded-md outline-none focus:border-[#7c6aff] transition-colors placeholder:text-[#6b6b85] resize-none font-mono" />
                  }
                </div>
              ))}
              <button onClick={trainBot} className="w-full py-3 rounded-md text-white text-[13px] font-bold tracking-wide cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
                style={{ fontFamily:"Syne,sans-serif", ...grad }}>⚡ Train Bot</button>
            </div>
            {toast && (
              <div className={`mx-4 mb-2 px-3 py-2.5 rounded-md text-[12px] border ${toast.type==="success" ? "bg-[rgba(79,255,176,0.1)] border-[rgba(79,255,176,0.3)] text-[#4fffb0]" : "bg-[rgba(255,80,80,0.1)] border-[rgba(255,80,80,0.3)] text-[#ff8080]"}`}>
                {toast.type==="success"?"✓ ":"✗ "}{toast.msg}
              </div>
            )}
            <div className="mx-4 mb-4 p-3 rounded-lg border border-[#2a2a3d] bg-[#0a0a0f]">
              <div className="text-[10px] text-[#7c6aff] uppercase tracking-widest mb-1 font-bold">💡 Chat Training</div>
              <div className="text-[11px] text-[#6b6b85] leading-relaxed">
                Chat normally. When I don't understand, I'll offer to learn right in the conversation!
              </div>
            </div>
          </div>
        )}

        {activeTab === "intents" && (
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
              {intentsLoading
                ? <div className="text-[#6b6b85] text-[12px] text-center py-5">Loading…</div>
                : intents===null
                  ? <div className="text-[#ff8080] text-[12px] text-center py-5">⚠️ Server unreachable</div>
                  : intents.length===0
                    ? <div className="text-[#6b6b85] text-[12px] text-center py-5">No intents yet</div>
                    : intents.map(intent => (
                      <div key={intent.tag} className="bg-[#1a1a26] border border-[#2a2a3d] rounded-lg p-3 relative hover:border-[#7c6aff] transition-colors">
                        <button onClick={()=>deleteIntent(intent.tag)} className="absolute top-2.5 right-2.5 text-[#6b6b85] hover:text-[#ff8080] text-lg leading-none cursor-pointer">×</button>
                        <div className="text-[11px] text-[#7c6aff] uppercase tracking-wider font-bold pr-5" style={{fontFamily:"Syne,sans-serif"}}>{intent.tag}</div>
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {intent.patterns.map(p => (
                            <span key={p} className="px-2 py-0.5 rounded-full text-[10px] bg-[rgba(124,106,255,0.1)] border border-[rgba(124,106,255,0.2)] text-[#7c6aff]">{p}</span>
                          ))}
                        </div>
                        <div className="text-[10px] text-[#6b6b85] mt-1.5">{intent.responses.length} response(s)</div>
                      </div>
                    ))
              }
            </div>
            <button onClick={loadIntents} className="mx-3.5 my-2.5 py-2.5 bg-transparent border border-[#2a2a3d] text-[#6b6b85] text-[11px] uppercase tracking-wider rounded-md hover:border-[#7c6aff] hover:text-[#7c6aff] transition-all cursor-pointer">
              ↻ Refresh Intents
            </button>
          </div>
        )}
      </div>
    </>
  );

  // ── Render ───────────────────────────────────────────────
  return (
    <div className="flex h-[100dvh] w-full bg-[#0a0a0f] text-[#e8e8f0] font-mono overflow-hidden relative">
      {/* Blobs */}
      <div className="fixed w-[400px] h-[400px] rounded-full bg-[#7c6aff] opacity-[0.07] blur-[80px] -top-32 -left-20 pointer-events-none z-0" />
      <div className="fixed w-[300px] h-[300px] rounded-full bg-[#ff6ab0] opacity-[0.07] blur-[80px] -bottom-20 -right-20 pointer-events-none z-0" />

      {/* ── Mobile overlay backdrop ── */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 z-30 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── SIDEBAR — desktop: static | mobile: slide-over ── */}
      <aside className={`
        fixed lg:relative top-0 left-0 h-full z-40
        w-[85vw] sm:w-80 min-w-0 lg:min-w-[300px]
        bg-[#12121a] border-r border-[#2a2a3d] flex flex-col
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:w-72 xl:w-80
      `}>
        <SidebarContent />
      </aside>

      {/* ── CHAT AREA ── */}
      <main className="relative z-10 flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Chat header */}
        <div className="flex items-center gap-3 px-4 sm:px-6 py-4 border-b border-[#2a2a3d] flex-shrink-0">
          {/* Hamburger — mobile */}
          <button onClick={() => setSidebarOpen(true)}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-md border border-[#2a2a3d] text-[#6b6b85] hover:text-[#7c6aff] hover:border-[#7c6aff] transition-all flex-shrink-0">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>

          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-base sm:text-[17px] flex-shrink-0" style={grad}>🤖</div>
          <div className="min-w-0 flex-1">
            <div className="text-[14px] sm:text-[15px] font-bold truncate" style={{fontFamily:"Syne,sans-serif"}}>Jatin's Bot</div>
            <div className="flex items-center gap-1.5 text-[10px] text-[#4fffb0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4fffb0] animate-pulse flex-shrink-0" />
              <span className="truncate">Online · <span>Hoon Par Sirf Aapke Liye</span> </span>
            </div>
          </div>

          {trainFlow !== TRAIN_IDLE && (
            <div className="flex-shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] border border-[#7c6aff] text-[#7c6aff] bg-[rgba(124,106,255,0.08)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c6aff] animate-pulse" />
              <span className="hidden sm:inline">Teaching</span>
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 sm:py-5 flex flex-col gap-3 sm:gap-3.5">
          {messages.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center gap-2.5 text-[#6b6b85] h-full py-10">
              <div className="text-4xl sm:text-5xl opacity-25">💬</div>
              <div className="text-[13px] text-center" style={{fontFamily:"Syne,sans-serif"}}>Start a conversation</div>
              <div className="text-[11px] text-center px-4">I'll ask to learn when I don't understand ✨</div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`flex gap-2 sm:gap-2.5 max-w-[90%] sm:max-w-[80%] lg:max-w-[75%] animate-[slideUp_0.22s_ease] ${m.role==="user" ? "self-end flex-row-reverse" : "self-start"}`}>
              <div
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-[13px] flex-shrink-0 mt-0.5 ${m.role==="bot" ? "" : "bg-[#1a1a26] border border-[#2a2a3d]"}`}
                style={m.role==="bot" ? grad : {}}
              >
                {m.role==="bot" ? "🤖" : "🧑"}
              </div>
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className={`px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-[14px] leading-relaxed whitespace-pre-line break-words ${
                  m.role==="bot"
                    ? m.trainStep
                      ? "bg-[rgba(124,106,255,0.08)] border border-[rgba(124,106,255,0.25)] rounded-[12px] rounded-bl-[3px] text-[#c4b8ff]"
                      : "bg-[#1a1a26] border border-[#2a2a3d] rounded-[12px] rounded-bl-[3px]"
                    : "bg-[#7c6aff] text-white rounded-[12px] rounded-br-[3px]"
                }`}>
                  {m.text}
                </div>

                {m.isTrainPrompt && trainFlow===TRAIN_IDLE && (
                  <div className="flex gap-2 flex-wrap">
                    <button onClick={()=>startTrainFromChat(m.originalMsg)}
                      className="px-3 py-1.5 rounded-lg text-[11px] font-bold text-white cursor-pointer hover:opacity-90 active:scale-95 transition-all"
                      style={grad}>
                      Yes, teach you! 🧠
                    </button>
                    <button onClick={skipTraining}
                      className="px-3 py-1.5 rounded-lg text-[11px] border border-[#2a2a3d] text-[#6b6b85] hover:border-[#7c6aff] hover:text-[#7c6aff] cursor-pointer transition-all">
                      Skip
                    </button>
                  </div>
                )}

                {m.tag && !m.trainStep && (
                  <div className="text-[9px] text-[#6b6b85] uppercase tracking-widest px-1">intent: {m.tag}</div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2 sm:gap-2.5 self-start animate-[slideUp_0.22s_ease]">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-[13px] flex-shrink-0" style={grad}>🤖</div>
              <div className="bg-[#1a1a26] border border-[#2a2a3d] rounded-[12px] rounded-bl-[3px] px-4 py-3 flex gap-1 items-center">
                {[0,0.2,0.4].map((d,idx) => (
                  <span key={idx} className="w-1.5 h-1.5 rounded-full bg-[#7c6aff] animate-bounce" style={{animationDelay:`${d}s`}} />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="px-3 sm:px-6 py-3 sm:py-3.5 border-t border-[#2a2a3d] flex-shrink-0">
          {trainFlow !== TRAIN_IDLE && (
            <div className="mb-2 flex items-center gap-2 text-[10px] text-[#7c6aff]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c6aff] flex-shrink-0" />
              <span className="truncate">
                {trainFlow===TRAIN_AWAIT_RESPONSE && `Reply for: "${pendingTrain.pattern}"`}
                {trainFlow===TRAIN_AWAIT_TAG && "Enter a tag/category name"}
                {trainFlow===TRAIN_AWAIT_CONFIRM && `Type "yes" to save or "no" to cancel`}
              </span>
            </div>
          )}
          <div className="flex gap-2 sm:gap-2.5 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px";
              }}
              onKeyDown={handleKey}
              rows={1}
              placeholder={
                trainFlow===TRAIN_AWAIT_RESPONSE ? `Reply to "${pendingTrain.pattern}"…` :
                trainFlow===TRAIN_AWAIT_TAG ? "Tag name e.g. mood_sad…" :
                trainFlow===TRAIN_AWAIT_CONFIRM ? '"yes" or "no"…' :
                "Type a message…"
              }
              className="flex-1 bg-[#1a1a26] border text-[#e8e8f0] text-[13px] sm:text-[14px] px-3 sm:px-4 py-2.5 sm:py-3 rounded-[10px] outline-none transition-colors resize-none max-h-[100px] leading-relaxed placeholder:text-[#6b6b85] font-mono"
              style={{ borderColor: trainFlow!==TRAIN_IDLE ? "#7c6aff" : "#2a2a3d" }}
            />
            <button onClick={sendMessage}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-[10px] flex items-center justify-center text-white flex-shrink-0 hover:opacity-90 active:scale-95 transition-all cursor-pointer"
              style={grad}>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
          <div className="text-[10px] text-[#6b6b85] mt-1.5 hidden sm:block">Enter to send · Shift+Enter new line</div>
        </div>
      </main>

      <style>{`
        @keyframes slideUp {
          from { opacity:0; transform:translateY(7px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </div>
  );
}