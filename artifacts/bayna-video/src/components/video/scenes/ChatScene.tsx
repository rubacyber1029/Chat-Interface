import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChatHeader, ChatInput } from './ChatUI';
import { SalaryCard } from './SalaryCard';

export function ChatScene({ step }: { step: 'greeting' | 'typing' | 'result' }) {
  const [typingText, setTypingText] = useState('');
  
  useEffect(() => {
    if (step === 'result') {
      setTypingText("مارس 2025");
      return;
    }
    
    if (step === 'typing') {
      const text = "مارس 2025";
      let i = 0;
      setTypingText('');
      const interval = setInterval(() => {
        setTypingText(text.substring(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 150);
      return () => clearInterval(interval);
    } else {
      setTypingText('');
    }
  }, [step]);

  return (
    <motion.div 
      className="flex-1 bg-slate-50 relative flex flex-col pt-32 pb-24 px-4 overflow-hidden z-10 absolute inset-0"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <ChatHeader show={true} />

      <div className="flex-1 flex flex-col justify-end gap-6 overflow-hidden">
        
        {/* Greeting message */}
        <motion.div 
          className="flex gap-2 w-full"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', damping: 20 }}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0 shadow-sm mt-1 z-10">
             <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
             </svg>
          </div>
          <div className="bg-white px-5 py-4 rounded-3xl rounded-tr-none shadow-sm border border-slate-100 max-w-[85%] relative">
             <div className="text-[13px] text-slate-800 font-bold leading-relaxed">
               مرحباً Alice Johnson 👋<br/>كيف يمكنني مساعدتك اليوم؟
             </div>
          </div>
        </motion.div>

        {/* User Message - Query */}
        <AnimatePresence>
          {step === 'result' && (
            <motion.div 
              className="flex gap-2 w-full justify-end"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, type: 'spring', damping: 20 }}
            >
              <div className="bg-indigo-500 text-white px-5 py-3 rounded-3xl rounded-tl-none shadow-md shadow-indigo-200/50 max-w-[85%] relative">
                 <div className="text-[14px] font-bold">مارس 2025</div>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0 mt-1 z-10 overflow-hidden border-2 border-white shadow-sm">
                 <span className="text-slate-500 text-[10px] font-bold font-mono">AJ</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bot Response - Salary Card */}
        <AnimatePresence>
          {step === 'result' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="overflow-visible"
            >
              <SalaryCard />
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <ChatInput show={true} typingText={step === 'result' ? '' : typingText} />
    </motion.div>
  );
}
