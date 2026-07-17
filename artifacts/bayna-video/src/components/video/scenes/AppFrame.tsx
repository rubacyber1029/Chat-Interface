import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AppFrameProps {
  currentScene: number;
  children: ReactNode;
}

export function AppFrame({ currentScene, children }: AppFrameProps) {
  const frameVariants = {
    0: { scale: 1, rotateY: 0, rotateX: 0, y: 0, x: 0 },
    1: { scale: 1.05, rotateY: -8, rotateX: 2, y: '-2vh', x: '-5vw' },
    2: { scale: 1.1, rotateY: 5, rotateX: -2, y: '-4vh', x: '5vw' },
    3: { scale: 1.15, rotateY: 0, rotateX: 0, y: 0, x: 0 },
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ perspective: '2000px' }}>
      <motion.div
        className="relative w-[380px] h-[800px] bg-white rounded-[40px] shadow-2xl overflow-hidden pointer-events-auto border-[8px] border-slate-100 flex flex-col"
        style={{ 
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0,0,0,0.05)',
          dir: 'rtl'
        }}
        variants={frameVariants}
        animate={currentScene.toString()}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        dir="rtl"
      >
        {/* Dynamic Notch/Header area */}
        <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-50">
          <div className="w-32 h-6 bg-slate-100 rounded-b-3xl"></div>
        </div>
        
        {children}
      </motion.div>
    </div>
  );
}
