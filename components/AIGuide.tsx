
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Command, Terminal } from 'lucide-react';
import { chatWithNexus } from '../services/geminiService';
import { useGame } from './GameContext';

const AIGuide: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Synthesis Node online. I am Sudhanshu\'s technical liaison. How can I assist your inquiry today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { addXP, unlockAchievement } = useGame();
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);
    addXP(15);
    unlockAchievement('talkative');

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));
    history.push({ role: 'user', parts: [{ text: userMsg }] });

    const aiResponse = await chatWithNexus(history);
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsTyping(false);
  };

  return (
    <>
      <div className="fixed bottom-10 right-10 z-[200]">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full glass flex items-center justify-center text-white border border-white/10 shadow-2xl group overflow-hidden"
        >
          <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors"></div>
          <Command size={24} className="group-hover:text-blue-500 transition-colors relative z-10" />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:w-[450px] bg-[#0a0a0c] border-l border-white/5 z-[250] flex flex-col shadow-[-40px_0_80px_rgba(0,0,0,0.5)]"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <div>
                <h3 className="text-xs font-syncopate font-bold text-white tracking-widest uppercase">AI_SYTHESIS_NODE</h3>
                <div className="flex items-center gap-2 mt-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                   <span className="text-[9px] font-syncopate text-white/40 uppercase">System Status: Optimal</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/20 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`text-[10px] font-syncopate uppercase tracking-widest mb-2 ${m.role === 'user' ? 'text-white/20' : 'text-blue-500'}`}>
                    {m.role === 'user' ? 'Operative' : 'Archive_Node'}
                  </div>
                  <div className={`text-sm font-light leading-relaxed ${m.role === 'user' ? 'text-white text-right' : 'text-slate-400'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-2">
                   <Terminal size={14} className="text-blue-500 animate-pulse" />
                   <span className="text-[10px] font-syncopate text-white/20 uppercase animate-pulse">Processing...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-8 border-t border-white/5 bg-black/20">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about Sudhanshu's tech stack or projects..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 pr-12 text-sm text-white placeholder:text-white/10 focus:outline-none focus:border-blue-500 transition-all font-light"
                />
                <button 
                  onClick={handleSend}
                  disabled={isTyping || !input.trim()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-blue-500 disabled:opacity-0 transition-all"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIGuide;
