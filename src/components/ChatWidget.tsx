import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Sparkles, AlertTriangle } from 'lucide-react';
import { ChatMessage } from '../types';

export default function ChatWidget({ theme }: { theme: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'assistant',
      text: "Hi there! I am SmahWeb AI, Smah's direct support agent. Looking to build a lightning-fast responsive small business portal or integrate an e-commerce shop? Ask me about custom services, Fiverr project placement, or scheduling consultations!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: inputMsg,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMsg('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Could not connect to Chat AI API');
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'system',
          text: `Connection Timeout. It looks like the SmahWeb service cannot be queried. Please verify your internet connection. (Error: ${err?.message || 'Express failure'})`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme.includes('dark');

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="chat-widget-root">
      {/* Floating launcher action */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            id="chat-launch-button"
            className="flex items-center justify-center p-4 rounded-full shadow-2xl cursor-pointer hover:scale-105 active:scale-95 transition-transform bg-teal-600 text-white shadow-teal-600/30"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold text-white uppercase animate-ping" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.95 }}
            id="chat-box-container"
            className={`w-96 rounded-2xl shadow-3xl flex flex-col overflow-hidden border ${
              isDark 
                ? 'bg-slate-900 border-slate-800 text-slate-100 shadow-slate-950/80' 
                : 'bg-white border-slate-200 text-slate-800 shadow-slate-300/60'
            }`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">SmahWeb Support AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] text-slate-500">Online & Grounded</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                id="close-chat-btn"
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Feed */}
            <div
              ref={scrollRef}
              className={`p-4 flex-1 h-80 overflow-y-auto space-y-3.5 ${
                isDark ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              {messages.map((m) => {
                const isUser = m.sender === 'user';
                const isSys = m.sender === 'system';
                return (
                  <div
                    key={m.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[82%] px-3.5 py-2 rounded-2xl text-xs leading-relaxed shadow-sm ${
                        isUser
                          ? 'bg-teal-600 text-white rounded-tr-none'
                          : isSys
                          ? 'bg-amber-100 text-amber-900 border border-amber-200 rounded-tl-none flex gap-1.5 items-start font-medium'
                          : isDark
                          ? 'bg-slate-950 text-slate-200 rounded-tl-none border border-slate-800'
                          : 'bg-white text-slate-800 rounded-tl-none border border-slate-200/80'
                      }`}
                    >
                      {isSys && <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />}
                      <div>
                        {m.text}
                        <span className="block text-[9px] text-right mt-1.5 opacity-60 font-mono">
                          {m.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div id="chat-loading" className="flex justify-start">
                  <div className={`px-4 py-2 rounded-2xl rounded-tl-none text-xs flex items-center gap-1.5 ${
                    isDark ? 'bg-slate-950 text-slate-400 border border-slate-800' : 'bg-white text-slate-500 border border-slate-200'
                  }`}>
                    <Sparkles className="w-3.5 h-3.5 text-teal-500 animate-spin" />
                    <span>Gemini is phrasing an answer...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSend}
              className={`p-3 border-t flex gap-2 ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Ask about website plans, Fiverr links..."
                id="chat-text-input"
                className={`flex-1 px-3 py-2 rounded-lg text-xs outline-none border transition-all ${
                  isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-teal-500'
                    : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-teal-500 focus:bg-white'
                }`}
              />
              <button
                type="submit"
                id="send-chat-payload"
                disabled={!inputMsg.trim() || loading}
                className={`p-2 rounded-lg bg-teal-600 text-white cursor-pointer hover:bg-teal-500 disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
