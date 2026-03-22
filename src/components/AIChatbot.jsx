import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIChatbot = React.memo(() => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hello! I am AIR OS Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    // Fetch from Backend API
    try {
      const res = await fetch('http://localhost:3001/api/chat', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ message: userMsg }) 
      });
      const data = await res.json();
      setMessages(prev => [...prev, data]);
    } catch (err) {
      let reply = "I'm processing live environmental vectors... 🌍 Fact check: Trees are pretty amazing. How else can I assist you tracking pollution parameters?";
      const lowerInput = userMsg.toLowerCase();
      
      // Update global passive awareness limits locally during Chatbot usage
      try {
        let xpData = JSON.parse(localStorage.getItem('AIR_OS_XP') || '{"score": 5, "awareness": 10, "searches": 2, "streak": 1}');
        xpData.awareness = Math.min(100, xpData.awareness + 2);
        localStorage.setItem('AIR_OS_XP', JSON.stringify(xpData));
      } catch (err) {}
      
      if (lowerInput.includes('aqi') || lowerInput.includes('pollution')) {
        reply = "My live sensor models suggest staying cautious. Long story short, if the AQI exceeds 100, maybe don't go for a marathon! 🏃 You can check the detailed Analytics pane for exact PM2.5 fractions.";
      } else if (lowerInput.includes('health') || lowerInput.includes('safe')) {
        reply = "Health rules strictly advise N95 masks indoors when AQI breaches 150. Basically, Netflix and chill for your lungs' sake! 🍿 Limit outdoor exertion.";
      } else if (lowerInput.includes('hindi') || lowerInput.includes('kaise') || lowerInput.includes('नमस्ते')) {
        reply = "नमस्ते! मैं AIR OS असिस्टेंट हूँ, 24/7 लाइव डेटा एनालिटिक्स पर काम कर रहा हूँ। अगर धुआँ ज़्यादा है तो घर पे रहें! 🧠 मैं आपकी हवा की गुणवत्ता जानने में कैसे मदद कर सकता हूँ?";
      } else if (lowerInput.includes('hinglish') || lowerInput.includes('kya')) {
        reply = "Hello ji! Main AIR OS Assistant hoon, live pollution models track kar raha hoon. Tension nahi lene ka, safety parameters check karne ke liye main yahan hoon! 😎";
      }

      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    }
  };

  return (
    <>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-neonPurple/20 backdrop-blur-md border border-neonPurple/50 rounded-full flex items-center justify-center text-neonPurple box-glow-purple z-50 overflow-hidden group"
        onClick={() => setIsOpen(true)}
      >
        <div className="absolute inset-0 bg-neonPurple/20 animate-pulse" />
        <MessageSquare className="w-6 h-6 relative z-10 group-hover:scale-110 transition-transform" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 glass-card flex flex-col z-50 overflow-hidden border border-neonPurple/30 box-glow-purple"
            style={{ height: '500px', maxHeight: '80vh' }}
          >
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/40">
              <div className="flex items-center gap-2">
                <div>
                  <h3 className="font-black tracking-tight text-lg">AIR OS Assistant</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-[#f39c12] shadow-[0_0_8px_#f39c12] animate-pulse" />
                    <span className="text-[8px] font-black tracking-widest uppercase opacity-90 text-[#f39c12]">Simulated ChatGPT (Needs API Key)</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Close UI Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-neonBlue/20 border border-neonBlue/30 text-black dark:text-white rounded-tr-sm font-medium' 
                      : 'bg-black/10 dark:bg-white/5 border border-black/20 dark:border-white/10 text-black dark:text-gray-200 rounded-tl-sm font-medium shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-black/40 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about AQI, health advice..." 
                className="flex-1 bg-white/10 dark:bg-black/40 border border-gray-300 dark:border-white/20 rounded-xl px-4 py-2 text-sm text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-white/50 caret-[var(--neon-purple)] focus:bg-white/30 dark:focus:bg-black/60 focus:outline-none focus:border-[var(--neon-purple)]/50"
              />
              <button 
                type="submit"
                className="w-10 h-10 rounded-xl bg-neonPurple/20 border border-neonPurple/50 flex items-center justify-center text-neonPurple hover:bg-neonPurple/30 transition-colors shrink-0"
              >
                <Send className="w-4 h-4 ml-1" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

export default AIChatbot;
