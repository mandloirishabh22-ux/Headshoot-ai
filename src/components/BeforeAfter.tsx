import React, { useState, useRef, useEffect } from "react";
import { ArrowLeftRight } from "lucide-react";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const position = clientX - left;
    const percentage = Math.max(0, Math.min(100, (position / width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="w-full text-center">
      <div 
        id="before-after-container"
        ref={containerRef}
        className="relative mx-auto h-[480px] w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-100 shadow-2xl shadow-slate-100 cursor-ew-resize select-none"
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* AFTER PORTRAIT (Professional LinkedIn Headshot) */}
        <div className="absolute inset-0 h-full w-full">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&auto=format&fit=crop&q=90" 
            alt="AI Professional After Portrait" 
            className="absolute inset-0 h-full w-full object-cover"
            draggable="false"
          />
          <div className="absolute top-4 right-4 z-20 rounded-full bg-blue-600 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white shadow-md">
            AI PRO PORTRAIT
          </div>
        </div>

        {/* BEFORE PORTRAIT (Original Phone Selfie) */}
        <div 
          className="absolute inset-0 h-full overflow-hidden z-10"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&auto=format&fit=crop&q=90" 
            alt="Original Phone Selfie Before" 
            className="absolute inset-0 h-[480px] w-[768px] max-w-none object-cover"
            style={{ width: containerRef.current?.getBoundingClientRect().width }}
            draggable="false"
          />
          <div className="absolute top-4 left-4 z-20 rounded-full bg-slate-950/90 backdrop-blur-md px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white">
            RAW SELFIE
          </div>
        </div>

        {/* SLIDER CONTROLLER HANDLE */}
        <div 
          className="absolute inset-y-0 z-30 w-1 bg-white cursor-ew-resize hover:w-1.5 transition-all shadow-[0_0_15px_rgba(0,0,0,0.3)]"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -left-5 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-850 shadow-xl transition active:scale-90">
            <ArrowLeftRight className="h-4 w-4" />
          </div>
        </div>
      </div>
      
      <p className="mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
        <span>◀ Drag to compare raw selfie and output headshot ▶</span>
      </p>
    </div>
  );
}
