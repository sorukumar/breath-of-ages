import React, { useEffect, useState, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from 'recharts';
import { INTRO_TIMELINE, BATON_EVENTS, SIMULATION_SPEED_FAST, SIMULATION_SPEED_SLOW } from '../constants';
import { BatonEvent } from '../types';
import { PlayCircle } from 'lucide-react';

interface IntroSequenceProps {
  onComplete: () => void;
}

const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const [currentYear, setCurrentYear] = useState(1000);
  const [activeBaton, setActiveBaton] = useState<BatonEvent | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const requestRef = useRef<number>(0);

  // Animation Loop
  const animate = () => {
    if (isPaused) return;

    setCurrentYear(prev => {
      // Pace Logic
      const speed = prev < 1950 ? SIMULATION_SPEED_FAST : SIMULATION_SPEED_SLOW;
      const nextYear = prev + speed;

      // Check for Baton Events
      const hitEvent = BATON_EVENTS.find(e => Math.floor(prev) < e.year && Math.floor(nextYear) >= e.year);
      
      if (hitEvent) {
        setActiveBaton(hitEvent);
        setIsPaused(true);
        // Auto-resume after delay
        setTimeout(() => {
           setIsPaused(false);
           setActiveBaton(null);
           // Restart loop
           requestRef.current = requestAnimationFrame(animate);
        }, 3500); 
        return Math.floor(nextYear); // Snap to year
      }

      if (nextYear >= 2024) {
        return 2024;
      }
      
      requestRef.current = requestAnimationFrame(animate);
      return nextYear;
    });
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPaused]); // Re-bind when pause state changes

  const chartData = INTRO_TIMELINE.map(pt => ({
    year: pt.year,
    value: pt.intensity,
    opacity: pt.year <= currentYear ? 1 : 0.1
  }));

  return (
    <div className="fixed inset-0 z-50 bg-sci-bg flex flex-col items-center justify-center p-8">
      {/* Cinematic Title */}
      <div className="absolute top-10 left-0 w-full text-center">
        <h1 className="font-display text-4xl text-white tracking-[0.3em] uppercase opacity-80">The Great Divergence</h1>
        <p className="font-mono text-neon-cyan/60 text-sm mt-2">ATMOSPHERIC HISTORY LOG: {Math.floor(currentYear)} AD</p>
      </div>

      {/* Main Chart Viz */}
      <div className="w-full max-w-5xl h-[50vh] relative border-b border-neon-cyan/30">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
             <defs>
                <linearGradient id="introGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff0055" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ff0055" stopOpacity={0}/>
                </linearGradient>
              </defs>
            <XAxis dataKey="year" hide type="number" domain={[1000, 2024]} />
            <YAxis hide domain={[0, 100]} />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#ff0055" 
              fill="url(#introGradient)" 
              strokeWidth={3}
              isAnimationActive={false} // We animate via data masking/clipping ideally, but here we just show full for simplicity or mask
            />
            {/* Mask overlay to reveal chart */}
            <ReferenceLine x={currentYear} stroke="#00f2ea" strokeDasharray="3 3" />
          </AreaChart>
        </ResponsiveContainer>
        
        {/* Simple mask to hide future data (hacky but effective) */}
        <div 
            className="absolute top-0 right-0 h-full bg-sci-bg/90 backdrop-blur-[2px] transition-all duration-75 border-l-2 border-neon-cyan box-content"
            style={{ width: `${((2024 - currentYear) / (2024 - 1000)) * 100}%` }}
        />
      </div>

      {/* Baton Card Overlay */}
      {activeBaton && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 animate-in fade-in zoom-in duration-500">
           <div className="bg-slate-900 border-2 p-8 max-w-xl w-full relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]" style={{ borderColor: activeBaton.color }}>
              <div className="absolute top-0 left-0 w-full h-2" style={{ background: activeBaton.color }} />
              <h2 className="text-6xl font-display text-white opacity-10 absolute -top-4 -right-4 pointer-events-none">{activeBaton.year}</h2>
              
              <div className="text-xs font-mono mb-2" style={{ color: activeBaton.color }}>/// BATON EVENT DETECTED</div>
              <h3 className="text-3xl font-display text-white mb-4 uppercase">{activeBaton.city}</h3>
              <h4 className="text-xl text-white/80 mb-4 border-b border-white/10 pb-2">{activeBaton.title}</h4>
              <p className="font-mono text-slate-400 leading-relaxed">
                  {activeBaton.description}
              </p>
           </div>
        </div>
      )}

      {/* Final CTA */}
      {currentYear >= 2024 && (
        <div className="mt-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
           <button 
             onClick={onComplete}
             className="group relative px-8 py-4 bg-transparent border border-neon-cyan overflow-hidden rounded-none"
           >
             <div className="absolute inset-0 w-0 bg-neon-cyan transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></div>
             <div className="flex items-center gap-3">
               <span className="font-display text-xl tracking-widest text-neon-cyan group-hover:text-white transition-colors">INITIALIZE ATMOSPHERE</span>
               <PlayCircle className="text-neon-cyan group-hover:text-white" />
             </div>
           </button>
        </div>
      )}
    </div>
  );
};

export default IntroSequence;
