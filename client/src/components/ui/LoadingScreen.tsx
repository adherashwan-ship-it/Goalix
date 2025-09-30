import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onLoadingComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#0a1929] to-[#1a2332] flex flex-col items-center justify-center z-50">
      {/* Glowing Logo */}
      <div className="relative mb-8 animate-pulse">
        <div className="absolute inset-0 blur-3xl bg-green-500 opacity-50 rounded-full"></div>
        <img 
          src="/goalix-logo.png" 
          alt="Goalix" 
          className="relative w-64 h-64 object-contain drop-shadow-[0_0_50px_rgba(16,185,129,0.8)]"
          style={{
            animation: 'glow 2s ease-in-out infinite'
          }}
        />
      </div>

      {/* Loading Bar */}
      <div className="w-80 h-2 bg-gray-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Loading Text */}
      <p className="text-white text-xl mt-4 font-bold tracking-wider">
        {progress < 100 ? 'LOADING...' : 'READY!'}
      </p>

      <style>{`
        @keyframes glow {
          0%, 100% {
            filter: drop-shadow(0 0 30px rgba(16, 185, 129, 0.6));
          }
          50% {
            filter: drop-shadow(0 0 60px rgba(16, 185, 129, 1));
          }
        }
      `}</style>
    </div>
  );
}
