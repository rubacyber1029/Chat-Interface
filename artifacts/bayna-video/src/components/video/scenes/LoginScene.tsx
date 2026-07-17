import { motion } from 'framer-motion';

export function LoginScene() {
  return (
    <motion.div 
      className="flex-1 bg-slate-50 flex flex-col px-6 pt-24 pb-8 absolute inset-0 z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40, filter: 'blur(10px)', scale: 0.95 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div 
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 20 }}
        className="mx-auto w-24 h-24 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-[28px] flex items-center justify-center shadow-xl shadow-indigo-200 mb-8"
      >
        <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">مساعد الموارد البشرية</h1>
        <p className="text-slate-500 font-medium">أهلاً بك في نظام بينة للموظفين</p>
      </motion.div>

      <div className="space-y-5 flex-1">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <label className="block text-sm font-bold text-slate-700 mb-2">الرقم الوظيفي</label>
          <div className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-4 text-slate-800 text-left font-mono font-medium shadow-sm" dir="ltr">
            EMP-8492
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <label className="block text-sm font-bold text-slate-700 mb-2">كلمة المرور</label>
          <div className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-4 text-slate-800 text-left tracking-widest shadow-sm" dir="ltr">
            ••••••••
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        className="mt-auto"
      >
        <div className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold text-lg text-center py-4 rounded-2xl shadow-lg shadow-indigo-200 relative overflow-hidden">
          <motion.div 
             className="absolute inset-0 bg-white"
             initial={{ opacity: 0, scale: 0 }}
             animate={{ opacity: [0, 0.3, 0], scale: [0, 2, 2] }}
             transition={{ delay: 3.5, duration: 0.8 }}
          />
          <span className="relative z-10">تسجيل الدخول</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
