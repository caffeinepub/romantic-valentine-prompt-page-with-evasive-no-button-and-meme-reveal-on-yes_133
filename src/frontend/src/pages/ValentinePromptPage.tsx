import { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ValentinePromptPage() {
  const [answered, setAnswered] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Initialize No button position to center-right
  useEffect(() => {
    if (containerRef.current && noButtonRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const buttonRect = noButtonRef.current.getBoundingClientRect();
      
      // Start with button in its natural position
      setNoButtonPosition({
        x: 0,
        y: 0
      });
    }
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current;
    const button = noButtonRef.current;
    
    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    
    // Calculate safe bounds (keep button fully visible)
    const maxX = containerRect.width - buttonRect.width - 40;
    const maxY = containerRect.height - buttonRect.height - 40;
    const minX = 20;
    const minY = 20;
    
    // Generate random position within bounds
    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;
    
    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleYesClick = () => {
    setAnswered(true);
  };

  if (answered) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 p-4">
        <div className="text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="space-y-4">
            <Heart className="w-20 h-20 mx-auto text-rose-500 fill-rose-500 animate-pulse" />
            <h1 className="text-4xl md:text-6xl font-bold text-rose-600">
              Good choice ❤️
            </h1>
          </div>
          <div className="max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-rose-200">
            <img 
              src="/assets/generated/good-choice-meme.dim_1200x800.png" 
              alt="Good choice meme"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 p-4 overflow-hidden">
      <div className="text-center space-y-12 max-w-2xl mx-auto">
        {/* Hearts decoration */}
        <div className="flex justify-center gap-4 animate-in fade-in slide-in-from-top duration-1000">
          <Heart className="w-8 h-8 text-rose-400 fill-rose-400 animate-pulse" style={{ animationDelay: '0ms' }} />
          <Heart className="w-12 h-12 text-rose-500 fill-rose-500 animate-pulse" style={{ animationDelay: '200ms' }} />
          <Heart className="w-8 h-8 text-rose-400 fill-rose-400 animate-pulse" style={{ animationDelay: '400ms' }} />
        </div>

        {/* Main question */}
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
          <h1 className="text-5xl md:text-7xl font-bold text-rose-600 leading-tight">
            Will you be my Valentine?
          </h1>
          <p className="text-xl md:text-2xl text-rose-400 font-medium">
            Choose wisely... 💕
          </p>
        </div>

        {/* Buttons container */}
        <div 
          ref={containerRef}
          className="relative w-full h-64 md:h-80 animate-in fade-in zoom-in duration-1000 delay-700"
        >
          {/* Yes button - fixed position */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -ml-32 md:-ml-40">
            <Button
              onClick={handleYesClick}
              size="lg"
              className="text-2xl md:text-3xl px-12 md:px-16 py-8 md:py-10 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold shadow-2xl hover:shadow-rose-300 transition-all duration-300 hover:scale-110 border-4 border-white"
            >
              Yes! 💖
            </Button>
          </div>

          {/* No button - moves on hover/touch */}
          <button
            ref={noButtonRef}
            onPointerEnter={moveNoButton}
            onPointerDown={moveNoButton}
            onTouchStart={moveNoButton}
            style={{
              position: 'absolute',
              left: noButtonPosition.x === 0 ? 'calc(50% + 8rem)' : `${noButtonPosition.x}px`,
              top: noButtonPosition.y === 0 ? '50%' : `${noButtonPosition.y}px`,
              transform: noButtonPosition.y === 0 ? 'translateY(-50%)' : 'none',
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
            className="text-xl md:text-2xl px-10 md:px-12 py-6 md:py-8 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500 text-gray-700 font-bold shadow-xl border-4 border-white cursor-pointer touch-none"
          >
            No 😢
          </button>
        </div>

        {/* Hint text */}
        <p className="text-sm md:text-base text-rose-300 italic animate-in fade-in duration-1000 delay-1000">
          (Hint: There's really only one right answer here...)
        </p>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-rose-300">
        © 2026. Built with <Heart className="inline w-4 h-4 fill-rose-400 text-rose-400" /> using{' '}
        <a 
          href="https://caffeine.ai" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-rose-500 transition-colors underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
