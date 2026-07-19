import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "model";
  content: string;
}

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hello! I am **TaxShield AI**, your personal Chartered Accountant assistant. \n\nI can help you analyze **GST registration**, choose between **New vs. Old Tax Regimes**, plan your **startup company incorporation**, or calculate tax exemptions. How can I assist you today?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const chips = [
    "How to register for GST?",
    "New vs Old Tax Regime?",
    "Documents for Pvt Ltd Company?",
    "Presumptive Taxation Sec 44ADA?"
  ];

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage = textToSend.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInputValue("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: messages.slice(-6) // send last 6 messages as context
        }),
      });

      if (!response.ok) {
        throw new Error("Could not connect to the tax server. Falling back to local advisory.");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", content: data.reply }]);
    } catch (err: any) {
      setError("Tax server is synchronizing. Please try submitting again.");
      console.error("Chat Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Safe renderer to handle simple bold tags and bullet points inside fallback replies
  const renderMessageContent = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, i) => {
      let formattedLine = line;
      // Handle simple markdown headers (###)
      if (line.startsWith("### ")) {
        return <h4 key={i} className="text-blue-600 font-extrabold text-xs mt-2 mb-1 font-display">{line.replace("### ", "")}</h4>;
      }
      // Handle bold text (**text**)
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;
      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="text-blue-600 font-extrabold">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const content = parts.length > 0 ? parts : formattedLine;

      // Handle bullets (*)
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        return (
          <ul key={i} className="list-disc pl-5 my-1 text-slate-600">
            <li>{line.trim().substring(2)}</li>
          </ul>
        );
      }
      return <p key={i} className="my-1 leading-relaxed text-slate-600">{content}</p>;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating launcher badge button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 relative group cursor-pointer border border-blue-500"
            aria-label="Open AI Tax Assistant Chat"
          >
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-500"></span>
            </span>
            <MessageSquare className="w-6 h-6" />
            <div className="absolute right-16 bg-slate-900 text-white text-xs py-1.5 px-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap border border-slate-800 shadow-md">
              Ask AI Tax Advisor
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded chat drawer interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="w-[90vw] sm:w-[400px] h-[550px] bg-white rounded-3xl border border-slate-200 shadow-xl flex flex-col overflow-hidden"
          >
            {/* Chat header */}
            <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-extrabold text-sm flex items-center gap-1.5 font-display">
                    TaxShield AI Assistant <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono font-bold">CA & Compliance Expert</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-1.5 rounded-full transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat message content box */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent"
            >
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex items-start gap-2.5 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      msg.role === "user" ? "bg-blue-600 border-blue-600 text-white" : "bg-blue-50 border border-blue-100 text-blue-600"
                    }`}>
                      {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-xs shadow-sm ${
                      msg.role === "user" 
                        ? "bg-blue-600 text-white rounded-tr-none" 
                        : "bg-white text-slate-800 rounded-tl-none border border-slate-200"
                    }`}>
                      {msg.role === "user" ? (
                        <p className="my-1 leading-relaxed text-white">{msg.content}</p>
                      ) : (
                        renderMessageContent(msg.content)
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="p-3 rounded-2xl bg-white border border-slate-200 rounded-tl-none shadow-sm">
                      <div className="flex space-x-1.5">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-100"></div>
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-200"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-50 border border-red-150 text-[10px] text-red-600">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Suggested quick chips */}
            {messages.length === 1 && (
              <div className="px-4 pb-2.5 pt-1.5 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-1.5">
                {chips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(chip)}
                    className="text-[10px] text-slate-600 bg-white border border-slate-200 hover:text-blue-600 hover:border-blue-300 px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap font-bold"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Chat inputs panel */}
            <div className="p-3 bg-white border-t border-slate-200">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about taxation, registration, etc..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-300 transition-all duration-300 cursor-pointer shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
