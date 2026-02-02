import React, { useEffect, useRef, useState } from 'react';
import { Ship, Waves, Anchor } from 'lucide-react';

interface ShipScrollAnimationProps {
  className?: string;
}

export const ShipScrollAnimation: React.FC<ShipScrollAnimationProps> = ({ className = "" }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = Math.min(currentScroll / totalHeight, 1);
      setScrollProgress(progress);
    };

    const handleVisibility = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        setIsVisible(isInViewport);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleVisibility);
    handleVisibility();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleVisibility);
    };
  }, []);

  const shipPosition = scrollProgress * 80; // Ship travels 80% of the container width
  const waveOffset = scrollProgress * 360; // Waves rotate based on scroll

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-32 overflow-hidden bg-gradient-to-b from-sky-100 to-blue-200 ${className}`}
    >
      {/* Ocean waves background */}
      <div className="absolute inset-0">
        <svg
          className="w-full h-full"
          viewBox="0 0 1200 128"
          preserveAspectRatio="none"
        >
          <path
            d={`M0,64 Q300,${64 + Math.sin(waveOffset * Math.PI / 180) * 10} 600,64 T1200,64 L1200,128 L0,128 Z`}
            fill="rgba(59, 130, 246, 0.3)"
            className="transition-all duration-300"
          />
          <path
            d={`M0,80 Q300,${80 + Math.sin((waveOffset + 60) * Math.PI / 180) * 8} 600,80 T1200,80 L1200,128 L0,128 Z`}
            fill="rgba(59, 130, 246, 0.5)"
            className="transition-all duration-300"
          />
          <path
            d={`M0,96 Q300,${96 + Math.sin((waveOffset + 120) * Math.PI / 180) * 6} 600,96 T1200,96 L1200,128 L0,128 Z`}
            fill="rgba(59, 130, 246, 0.7)"
            className="transition-all duration-300"
          />
        </svg>
      </div>

      {/* Ship */}
      <div
        className={`absolute top-8 transition-all duration-500 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{
          left: `${shipPosition}%`,
          transform: `translateX(-50%) translateY(${Math.sin(scrollProgress * Math.PI * 2) * 5}px)`,
        }}
      >
        <div className="relative">
          {/* Ship shadow */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-black/20 rounded-full blur-sm"></div>
          
          {/* Ship icon container */}
          <div className="relative bg-white rounded-lg shadow-lg p-3 border-2 border-blue-300">
            <Ship className="w-8 h-8 text-blue-600" />
            {/* Small flag on ship */}
            <div className="absolute -top-2 -right-2 w-3 h-2 bg-red-500 rounded-sm"></div>
          </div>
          
          {/* Wake effect */}
          <div 
            className="absolute top-1/2 -left-4 w-4 h-1 bg-white/60 rounded-full"
            style={{
              transform: `translateY(-50%) scaleX(${Math.max(0, 1 - shipPosition / 100)})`,
              transformOrigin: 'right center',
            }}
          ></div>
        </div>
      </div>

      {/* Floating anchors */}
      <div className="absolute top-4 left-8 animate-bounce" style={{ animationDelay: '0s' }}>
        <Anchor className="w-4 h-4 text-blue-400/50" />
      </div>
      <div className="absolute top-12 right-12 animate-bounce" style={{ animationDelay: '1s' }}>
        <Anchor className="w-3 h-3 text-blue-400/40" />
      </div>
      <div className="absolute bottom-8 left-1/4 animate-bounce" style={{ animationDelay: '2s' }}>
        <Waves className="w-4 h-4 text-blue-300/50" />
      </div>

      {/* Progress indicator */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-500 rounded-full transition-all duration-300"
          style={{ width: `${scrollProgress * 100}%` }}
        ></div>
      </div>

      {/* Port labels */}
      <div className="absolute top-2 left-4 text-xs font-medium text-blue-700">Origin</div>
      <div className="absolute top-2 right-4 text-xs font-medium text-blue-700">Destination</div>
    </div>
  );
};
