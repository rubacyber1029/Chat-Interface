import { motion } from 'framer-motion';

export function PersistentBackground({ currentScene }: { currentScene: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Background blobs */}
      <motion.div
        className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full mix-blend-multiply opacity-40 blur-[100px]"
        style={{ background: 'linear-gradient(to bottom right, #6366f1, #7c3aed)' }}
        animate={{
          x: currentScene === 0 ? '0vw' : currentScene === 1 ? '-10vw' : currentScene === 2 ? '-20vw' : '0vw',
          y: currentScene === 0 ? '0vh' : currentScene === 1 ? '5vh' : currentScene === 2 ? '10vh' : '0vh',
          scale: currentScene === 3 ? 1.5 : 1,
        }}
        transition={{ duration: 3, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full mix-blend-multiply opacity-30 blur-[100px]"
        style={{ background: 'linear-gradient(to top right, #10b981, #3b82f6)' }}
        animate={{
          x: currentScene === 0 ? '0vw' : currentScene === 1 ? '15vw' : currentScene === 2 ? '5vw' : '0vw',
          y: currentScene === 0 ? '0vh' : currentScene === 1 ? '-5vh' : currentScene === 2 ? '-15vh' : '0vh',
          scale: currentScene === 3 ? 1.2 : 1,
        }}
        transition={{ duration: 4, ease: 'easeInOut' }}
      />
      
      {/* Noise overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />
    </div>
  );
}
