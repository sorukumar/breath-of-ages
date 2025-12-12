import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { HISTORICAL_DATA_DELHI } from '../constants';
import { X } from 'lucide-react';

interface DelhiDeepDiveProps {
  onClose: () => void;
}

const DelhiDeepDive: React.FC<DelhiDeepDiveProps> = ({ onClose }) => {
  return (
    <div className="absolute inset-4 z-40 bg-sci-bg/95 backdrop-blur-xl border border-neon-cyan/30 rounded-xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div className="p-6 border-b border-slate-800 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-display text-white mb-2">SECTOR: NEW DELHI</h1>
          <div className="flex gap-4 text-xs font-mono text-neon-cyan">
             <span>STATUS: BATON HOLDER</span>
             <span>PEAK: 2018</span>
             <span>TREND: VOLATILE</span>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X className="text-white" />
        </button>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 p-6 overflow-y-auto">
        
        {/* Main Chart */}
        <div className="col-span-8 bg-black/40 border border-slate-800 rounded-xl p-4 flex flex-col">
           <h3 className="text-sm font-mono text-slate-400 mb-4">HISTORICAL PM2.5 TRAJECTORY (1950-2024)</h3>
           <div className="flex-1 min-h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={HISTORICAL_DATA_DELHI}>
                 <defs>
                    <linearGradient id="delhiGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#9900ff" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#9900ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                 <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                 <XAxis dataKey="year" stroke="#94a3b8" />
                 <YAxis stroke="#94a3b8" />
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#0f172a', borderColor: '#9900ff' }}
                   itemStyle={{ color: '#e2e8f0' }}
                 />
                 <Area type="monotone" dataKey="value" stroke="#9900ff" fill="url(#delhiGradient)" strokeWidth={3} />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Narrative Blocks */}
        <div className="col-span-4 flex flex-col gap-4">
           {[
             { title: "WHAT CHANGED?", content: "Post-1990 economic liberalization accelerated vehicular density. Coupled with the 'Green Revolution's' agricultural byproducts, the winter air became a trap." },
             { title: "NOT JUST DOOM", content: "Delhi has the world's largest fleet of CNG public transport. The metro expansion is a monumental feat of green infrastructure." },
             { title: "FUTURE SCENARIOS", content: "Scenario A: Regional airshed management reduces crop burning by 80%. Scenario B: Urban heat island effect exacerbates stagnation." }
           ].map((block, i) => (
             <div key={i} className="bg-slate-900/50 border-l-2 border-neon-cyan p-4">
               <h4 className="font-display text-white text-sm mb-2">{block.title}</h4>
               <p className="font-mono text-slate-400 text-xs leading-relaxed">{block.content}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default DelhiDeepDive;
