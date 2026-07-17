import { motion } from 'framer-motion';

interface ChatHeaderProps {
  show: boolean;
}

export function ChatHeader({ show }: ChatHeaderProps) {
  return (
    <motion.div 
      className="absolute top-0 inset-x-0 h-28 bg-white z-20 flex flex-col justify-end px-6 pb-4 border-b border-slate-100 shadow-sm rounded-t-[32px]"
      initial={{ y: '-100%' }}
      animate={show ? { y: 0 } : { y: '-100%' }}
      transition={{ duration: 0.8, type: 'spring', damping: 20 }}
    >
      <div className="flex items-center justify-between mt-8">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-full flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
              </svg>
            </div>
            <motion.div 
              className="absolute bottom-0 left-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: 'spring' }}
            />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-tight">مساعد الموارد البشرية</h2>
            <motion.span 
              className="text-xs font-semibold text-emerald-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              متاح الآن
            </motion.span>
          </div>
        </div>
        
        <button className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}

interface ChatInputProps {
  show: boolean;
  typingText: string;
}

export function ChatInput({ show, typingText }: ChatInputProps) {
  return (
    <motion.div 
      className="absolute bottom-0 inset-x-0 bg-white p-4 z-20 border-t border-slate-100 rounded-b-[32px]"
      initial={{ y: '100%' }}
      animate={show ? { y: 0 } : { y: '100%' }}
      transition={{ duration: 0.8, type: 'spring', damping: 20 }}
    >
      <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full p-2 pl-4">
        <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center shadow-sm shadow-indigo-200 shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        <div className="flex-1 text-right px-2 overflow-hidden flex items-center">
          <span className="text-slate-800 font-medium text-sm whitespace-nowrap">
            {typingText || <span className="text-slate-400">اكتب رسالتك هنا...</span>}
            {typingText.length > 0 && typingText.length < 9 && (
              <motion.span 
                className="inline-block w-0.5 h-4 bg-indigo-500 align-middle ml-1"
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              />
            )}
          </span>
        </div>
        <button className="text-slate-400 p-2 shrink-0">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}
