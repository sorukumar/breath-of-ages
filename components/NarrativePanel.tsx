import React, { useEffect, useState } from 'react';
import { NarrativeResponse } from '../types';

interface NarrativePanelProps {
  data: NarrativeResponse;
  isLoading: boolean;
  year: number;
}

const NarrativePanel: React.FC<NarrativePanelProps> = ({ data, isLoading, year }) => {
  const [displayedText, setDisplayedText] = useState('');

  // Typewriter effect
  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const speed = 20;
    
    // Simple fast typewriter
    const interval = setInterval(() => {
      if (i < data.content.length) {
        setDisplayedText(prev => prev + data.content.charAt(i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [data.content]);

  return (
    <div className="bg-sci-panel backdrop-blur-md border-l-4 border-neon-cyan p-6 rounded-r-lg relative overflow-hidden group">
      {/* Scanline overlay */}
      <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ5eWl5eGZ5eGZ5eGZ5eGZ5eGZ5eGZ5eGZ5eGZ5/xT9IgN8YKkR8Q/giphy.gif')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
      
      <div className="flex justify-between items-baseline mb-2">
        <h2 className="text-2xl font-display text-neon-cyan uppercase tracking-widest">
          {isLoading ? <span className="animate-pulse">ANALYZING...</span> : data.title}
        </h2>
        <span className="text-sm font-mono text-neon-cyan/60">REF_YEAR::{year}</span>
      </div>

      <div className="font-mono text-gray-300 leading-relaxed min-h-[80px]">
        {displayedText}
        <span className="animate-pulse inline-block w-2 h-4 bg-neon-cyan ml-1 align-middle"></span>
      </div>

      <div className="mt-6 flex gap-4">
        <div className="flex-1 bg-slate-800/50 p-2 rounded border border-white/10">
          <div className="text-xs text-neon-red mb-1 font-bold">SMOG DOMINANCE</div>
          <div className="h-2 bg-slate-700 w-full rounded-full overflow-hidden">
            <div 
              className="h-full bg-neon-red transition-all duration-1000 ease-out" 
              style={{ width: `${data.metrics.dominance}%` }}
            />
          </div>
        </div>
        <div className="flex-1 bg-slate-800/50 p-2 rounded border border-white/10">
          <div className="text-xs text-neon-green mb-1 font-bold">RECOVERY VECTOR</div>
          <div className="h-2 bg-slate-700 w-full rounded-full overflow-hidden">
            <div 
              className="h-full bg-neon-green transition-all duration-1000 ease-out" 
              style={{ width: `${data.metrics.hope}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NarrativePanel;
