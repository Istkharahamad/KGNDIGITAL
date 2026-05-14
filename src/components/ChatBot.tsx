import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Minimize2, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  isTyping?: boolean;
}

export const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: "Hi there! 👋 I'm KGN, your AI assistant. How can I help you today? Whether you have questions about our services or need help getting started to build something amazing, I'm here for you.",
      sender: 'bot',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  // Initialize chat session lazily
  useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: "You are KGN, an AI assistant representing KGN Digital, a web and mobile app agency. Be helpful, concise, and professional. Guide users towards KGN Digital's services like web app development, mobile apps, UI/UX, and SEO. Attempt to collect leads if appropriate by encouraging users to 'Talk to Sales' or 'Book a Free Consultation'.",
        },
      });
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    
    // Add user message
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text: userMessage, sender: 'user' },
    ]);
    
    setIsTyping(true);

    try {
      if (!chatRef.current) {
         throw new Error("Chat not initialized");
      }
      
      const response = await chatRef.current.sendMessage({ message: userMessage });
      const text = response.text || "I'm sorry, I encountered an issue. Could you try asking me again?";
      
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), text: text, sender: 'bot' },
      ]);
    } catch (error) {
      console.error('Error generating chat response:', error);
      setMessages((prev) => [
        ...prev,
        { 
          id: (Date.now() + 1).toString(), 
          text: "I'm sorry, I'm having trouble connecting right now. Please try again later or contact our support team.", 
          sender: 'bot' 
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 p-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-lg shadow-indigo-600/30 z-50 flex items-center justify-center transition-colors"
          >
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 w-full max-w-[380px] h-[600px] max-h-[80vh] bg-[#111] border border-white/10 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden sm:right-6 sm:bottom-6 right-0 bottom-0 sm:w-auto"
            style={{ width: 'calc(100% - 48px)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-[#161B22] border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center border border-white/10 relative">
                  <Bot className="w-4 h-4 text-white" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#161B22] rounded-full"></span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">KGN</h3>
                  <p className="text-xs text-slate-400 font-medium">Digital Assistant</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-slate-400">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-md transition-colors"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/10 text-slate-400 hover:text-white rounded-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#05070A]/50">
              {messages.map((message) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'user' 
                        ? 'bg-[#161B22] border border-white/10' 
                        : 'bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/20'
                    }`}>
                      {message.sender === 'user' ? (
                        <User className="w-4 h-4 text-slate-300" />
                      ) : (
                        <Bot className="w-4 h-4 text-indigo-400" />
                      )}
                    </div>
                    
                    <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      message.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-tr-sm'
                        : 'bg-[#161B22] border border-white/5 text-slate-200 rounded-tl-sm'
                    }`}>
                      {message.sender === 'bot' ? (
                        <div className="markdown-body prose prose-invert prose-p:my-1 prose-a:text-indigo-400 max-w-none text-sm">
                          <Markdown>{message.text}</Markdown>
                        </div>
                      ) : (
                        message.text
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                   <div className="flex gap-3 max-w-[85%]">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                      <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
                    </div>
                    <div className="px-4 py-3 bg-[#161B22] border border-white/5 rounded-2xl rounded-tl-sm flex items-center gap-1.5 h-[44px]">
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-[#161B22] border-t border-white/5">
              <div className="flex items-end gap-2 bg-[#05070A] p-1.5 pr-2 rounded-xl border border-white/10 focus-within:border-indigo-500/50 transition-colors">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask KGN a question..."
                  className="flex-1 bg-transparent px-3 py-2 text-sm text-white focus:outline-none placeholder:text-slate-500 min-w-0"
                  disabled={isTyping}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="p-2.5 bg-indigo-600 disabled:bg-[#161B22] disabled:text-slate-500 
                  hover:bg-indigo-500 text-white rounded-lg transition-colors flex-shrink-0"
                >
                  <Send className="w-4 h-4 shrink-0" />
                </button>
              </div>
              <div className="text-center mt-3">
                <span className="text-[10px] text-slate-500 font-medium tracking-wide">POWERED BY GEMINI AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
