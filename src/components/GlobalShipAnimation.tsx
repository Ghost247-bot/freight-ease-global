import React, { useEffect, useState, useRef } from 'react';
import { Ship, Waves, Anchor } from 'lucide-react';

interface GlobalShipAnimationProps {
  className?: string;
}

export const GlobalShipAnimation: React.FC<GlobalShipAnimationProps> = ({ className = "" }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shipPosition, setShipPosition] = useState({ x: 0, y: 50 });
  const [waveOffset, setWaveOffset] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = Math.min(currentScroll / totalHeight, 1);
      setScrollProgress(progress);
      
      // Calculate ship position - travels from left to right across the entire page
      const newX = progress * 100; // 0% to 100% horizontally
      const newY = 50 + Math.sin(progress * Math.PI * 4) * 20; // Wave motion vertically
      
      setShipPosition({ x: newX, y: newY });
      setWaveOffset(progress * 720); // Rotating waves
    };

    const handleVisibility = () => {
      // Always visible on homepage
      setIsVisible(true);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleVisibility);
    handleScroll();
    handleVisibility();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleVisibility);
    };
  }, []);

  // Don't render if not on homepage
  if (window.location.pathname !== '/') return null;

  return (
    <div 
      ref={containerRef}
      className={`fixed top-0 left-0 w-full h-full pointer-events-none z-50 ${className}`}
      style={{ background: 'transparent' }}
    >
      {/* Ship Container */}
      <div
        className={`absolute transition-all duration-300 ease-out ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
        style={{
          left: `${shipPosition.x}%`,
          top: `${shipPosition.y}%`,
          transform: `translate(-50%, -50%) rotate(${Math.sin(scrollProgress * Math.PI * 2) * 5}deg)`,
        }}
      >
        <div className="relative">
          {/* Ship Shadow */}
          <div 
            className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-black/20 rounded-full blur-sm"
            style={{
              transform: `translateX(-50%) scaleX(${Math.max(0.3, 1 - Math.abs(shipPosition.x - 50) / 50)})`,
            }}
          ></div>
          
          {/* Ship Icon */}
          <div className="relative bg-white rounded-lg shadow-lg p-3 border-2 border-blue-300 animate-pulse-slow">
            <Ship className="w-8 h-8 text-blue-600" />
            {/* Small flag on ship */}
            <div className="absolute -top-2 -right-2 w-3 h-2 bg-red-500 rounded-sm animate-bounce-gentle"></div>
          </div>
          
          {/* Wake Effect */}
          <div 
            className="absolute top-1/2 -left-8 h-1 bg-gradient-to-l from-white/60 to-transparent rounded-full"
            style={{
              transform: `translateY(-50%) scaleX(${Math.max(0, 1 - shipPosition.x / 100)})`,
              transformOrigin: 'right center',
              width: `${Math.max(0, 40 - shipPosition.x / 2.5)}px`,
            }}
          ></div>
        </div>
      </div>

      {/* Floating Ocean Elements */}
      <div className="absolute top-10 left-10 animate-float" style={{ animationDelay: '0s' }}>
        <Anchor className="w-6 h-6 text-blue-400/30" />
      </div>
      <div className="absolute top-20 right-20 animate-float" style={{ animationDelay: '1s' }}>
        <Waves className="w-8 h-8 text-blue-300/25" />
      </div>
      <div className="absolute bottom-20 left-1/4 animate-float" style={{ animationDelay: '2s' }}>
        <Anchor className="w-5 h-5 text-blue-400/25" />
      </div>
      <div className="absolute bottom-32 right-1/3 animate-float" style={{ animationDelay: '3s' }}>
        <Waves className="w-6 h-6 text-blue-300/20" />
      </div>

      {/* Progress Indicator - Small and subtle */}
      <div className="fixed bottom-6 right-6 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-blue-200">
        <div className="flex items-center gap-3">
          <Ship className="w-4 h-4 text-blue-600" />
          <div className="flex flex-col gap-1">
            <div className="text-xs font-medium text-gray-700">Journey Progress</div>
            <div className="w-24 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-300"
                style={{ width: `${scrollProgress * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="text-xs font-bold text-blue-600">
            {Math.round(scrollProgress * 100)}%
          </div>
        </div>
      </div>

      {/* Section Waypoints */}
      {scrollProgress > 0.1 && scrollProgress < 0.3 && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-blue-200 animate-fade-in">
          <div className="text-sm font-medium text-blue-700">🚢 Tracking Services</div>
        </div>
      )}
      
      {scrollProgress > 0.4 && scrollProgress < 0.6 && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-blue-200 animate-fade-in">
          <div className="text-sm font-medium text-blue-700">📦 Service Options</div>
        </div>
      )}
      
      {scrollProgress > 0.7 && scrollProgress < 0.9 && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-blue-200 animate-fade-in">
          <div className="text-sm font-medium text-blue-700">📰 Latest News</div>
        </div>
      )}

      {scrollProgress >= 0.95 && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-green-200 animate-fade-in">
          <div className="text-sm font-medium text-green-700">🎉 Journey Complete!</div>
        </div>
      )}
    </div>
  );
};
