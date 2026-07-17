import { motion } from 'framer-motion';

export function SalaryCard() {
  return (
    <motion.div 
      className="flex gap-2 mt-2 w-full"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, type: 'spring', damping: 22 }}
    >
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0 shadow-sm mt-1 z-10">
        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
        </svg>
      </div>
      
      <div className="bg-white border border-slate-100 rounded-3xl rounded-tr-none shadow-xl shadow-slate-200/60 w-[270px] overflow-hidden flex flex-col relative">
        {/* Decorative background blur inside card */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-50/50 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />

        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-4 text-white relative overflow-hidden shadow-sm">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjwvcmVjdD4KPHBhdGggZD0iTTAgMEw4IDhaTTAgOEw4IDBaIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] opacity-20" />
          <h3 className="font-bold text-[17px] mb-1 relative z-10 tracking-tight">تفاصيل الراتب</h3>
          <p className="text-indigo-100 text-[11px] font-medium relative z-10 opacity-90">مسير رواتب شهر مارس 2025</p>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-4 relative z-10">
          <motion.div 
            className="flex justify-between items-center border-b border-slate-100 pb-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, type: 'spring', damping: 20 }}
          >
            <div>
              <div className="text-[11px] text-slate-500 font-bold mb-1">الراتب الأساسي</div>
              <div className="text-base font-extrabold text-slate-800">15,000 <span className="text-[10px] text-slate-400 font-bold">ر.س</span></div>
            </div>
            <div className="text-right bg-emerald-50 rounded-xl px-3 py-1.5 border border-emerald-100/50">
              <div className="text-[10px] text-emerald-600 font-bold mb-0.5">البدلات</div>
              <div className="text-emerald-500 font-extrabold text-sm">+2,000 <span className="text-[10px] font-bold">ر.س</span></div>
            </div>
          </motion.div>

          <motion.div 
            className="flex flex-col gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, type: 'spring', damping: 20 }}
          >
            <div className="text-[11px] font-bold text-slate-400 mb-0.5 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              الخصميات
            </div>
            
            <div className="flex justify-between items-center bg-slate-50/80 rounded-xl px-3 py-2 border border-slate-100/50">
              <span className="text-slate-600 font-bold text-[11px]">التأمينات الاجتماعية</span>
              <span className="text-rose-500 font-extrabold text-xs">-1,500 <span className="font-bold text-[9px] opacity-70">ر.س</span></span>
            </div>
            
            <div className="flex justify-between items-center bg-slate-50/80 rounded-xl px-3 py-2 border border-slate-100/50">
              <span className="text-slate-600 font-bold text-[11px]">غياب (يوم واحد)</span>
              <span className="text-rose-500 font-extrabold text-xs">-500 <span className="font-bold text-[9px] opacity-70">ر.س</span></span>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div 
          className="bg-slate-50 px-5 py-4 border-t border-slate-100 flex justify-between items-center"
          initial={{ opacity: 0, y: 20, backgroundColor: '#ffffff' }}
          animate={{ opacity: 1, y: 0, backgroundColor: '#f8fafc' }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <span className="font-extrabold text-slate-700 text-sm">صافي الراتب</span>
          <motion.div 
            className="text-[22px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.4, type: 'spring', stiffness: 400 }}
          >
            15,000 <span className="text-xs font-bold text-slate-400">ر.س</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
