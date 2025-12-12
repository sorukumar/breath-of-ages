import React from 'react';
import { CityProfile, PersonaType, NarrativeResponse } from '../types';
import { Users, Shield, Microscope, ScrollText, Binary } from 'lucide-react';
import NarrativePanel from './NarrativePanel';

interface DashboardProps {
  selectedCity: CityProfile;
  narrative: NarrativeResponse | null;
  isLoading: boolean;
  activePersona: PersonaType;
  onPersonaChange: (p: PersonaType) => void;
  onVersusMode: () => void;
  versusCity?: CityProfile;
  comparisonText?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  selectedCity, 
  narrative, 
  isLoading, 
  activePersona, 
  onPersonaChange,
  onVersusMode,
  versusCity,
  comparisonText
}) => {

  return (
    <div className="h-full flex flex-col gap-4">
      {/* City Header */}
      <div className="bg-sci-panel border border-slate-700 p-4 rounded-lg backdrop-blur-md">
        <h2 className="text-3xl font-display text-white tracking-wider">{selectedCity.name.toUpperCase()}</h2>
        <div className="flex items-center gap-4 mt-2 font-mono text-sm text-slate-400">
           <span>LAT: {selectedCity.coords.lat.toFixed(2)}</span>
           <span className={`px-2 py-0.5 rounded text-black font-bold ${selectedCity.currentAqi > 100 ? 'bg-neon-red' : 'bg-neon-green'}`}>
             AQI: {selectedCity.currentAqi}
           </span>
        </div>
      </div>

      {/* Persona Selector */}
      <div className="flex gap-2 p-1 bg-black/40 rounded-lg border border-slate-800">
         {[
           { id: 'SCIENTIST', icon: Microscope, label: 'DATA' },
           { id: 'HISTORIAN', icon: ScrollText, label: 'HIST' },
           { id: 'FUTURIST', icon: Binary, label: 'FUTR' },
           { id: 'GUARDIAN', icon: Shield, label: 'GDN' },
         ].map((p) => (
           <button
             key={p.id}
             onClick={() => onPersonaChange(p.id as PersonaType)}
             className={`flex-1 flex flex-col items-center gap-1 py-2 rounded transition-all ${activePersona === p.id ? 'bg-slate-700 text-neon-cyan shadow-[0_0_10px_rgba(0,242,234,0.2)]' : 'text-slate-500 hover:text-white'}`}
           >
             <p.icon size={16} />
             <span className="text-[10px] font-mono">{p.label}</span>
           </button>
         ))}
      </div>

      {/* Narrative Output - Now using the sophisticated NarrativePanel */}
      <div className="flex-1 min-h-0 flex flex-col">
         {narrative ? (
             <NarrativePanel 
                data={narrative} 
                isLoading={isLoading} 
                year={new Date().getFullYear()} 
             />
         ) : (
             <div className="flex-1 bg-sci-panel border border-slate-700 p-6 rounded-lg flex items-center justify-center text-slate-500 font-mono text-sm">
                 {isLoading ? "ESTABLISHING UPLINK..." : "SELECT DATA STREAM"}
             </div>
         )}
      </div>

      {/* Versus Mode Card */}
      <div className="bg-slate-900/80 border border-slate-700 p-4 rounded-lg mt-auto">
         {!versusCity ? (
           <button 
             onClick={onVersusMode}
             className="w-full py-3 bg-neon-cyan/10 border border-neon-cyan/50 text-neon-cyan font-display text-sm tracking-widest hover:bg-neon-cyan/20 transition-all"
           >
             FIND ANTIPODE TARGET
           </button>
         ) : (
           <div className="animate-in slide-in-from-bottom-2">
             <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-500">VS. ANTIPODE</span>
                <button onClick={onVersusMode} className="text-[10px] text-neon-red hover:underline">RESET</button>
             </div>
             <div className="flex justify-between items-end mb-3">
                <div className="text-xl font-display text-white">{versusCity.name}</div>
                <div className="text-2xl font-bold text-neon-cyan">{versusCity.currentAqi} <span className="text-xs font-normal text-slate-500">AQI</span></div>
             </div>
             <p className="text-xs font-mono text-slate-400 border-t border-slate-700 pt-2 italic">
               "{comparisonText}"
             </p>
           </div>
         )}
      </div>
    </div>
  );
};

export default Dashboard;