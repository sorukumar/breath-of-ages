import React, { useState, useEffect } from 'react';
import { Globe2, Key, Target, X } from 'lucide-react';
import IntroSequence from './components/IntroSequence';
import GlobeView from './components/GlobeView';
import Dashboard from './components/Dashboard';
import DelhiDeepDive from './components/DelhiDeepDive';
import { CITIES } from './constants';
import { CityProfile, PersonaType, NarrativeResponse } from './types';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  // Application State
  const [showIntro, setShowIntro] = useState(true);
  const [showDeepDive, setShowDeepDive] = useState(false);
  
  const [apiKey, setApiKey] = useState('');
  
  // Safe default selection logic
  const defaultCity = CITIES.find(c => c.id === 'london') || CITIES[0];
  const [selectedCity, setSelectedCity] = useState<CityProfile>(defaultCity);
  
  const [versusCity, setVersusCity] = useState<CityProfile | undefined>(undefined);
  const [comparisonText, setComparisonText] = useState('');
  
  const [activePersona, setActivePersona] = useState<PersonaType>('SCIENTIST');
  const [narrative, setNarrative] = useState<NarrativeResponse | null>(null);
  const [loadingNarrative, setLoadingNarrative] = useState(false);

  // --- Handlers ---

  const handleCitySelect = (city: CityProfile) => {
    setSelectedCity(city);
    // Reset Versus if active
    setVersusCity(undefined);
  };

  const handleApiKeyChange = (key: string) => {
    setApiKey(key);
    geminiService.updateKey(key);
  };

  const fetchNarrative = async () => {
    setLoadingNarrative(true);
    const result = await geminiService.generateNarrative(selectedCity.name, activePersona, selectedCity.currentAqi);
    setNarrative(result);
    setLoadingNarrative(false);
  };

  const handleVersusMode = async () => {
    if (versusCity) {
      setVersusCity(undefined);
      return;
    }
    
    // Calculate Antipode
    // Lat = -Lat, Lng = Lng + 180 (normalized)
    const antLat = -selectedCity.coords.lat;
    let antLng = selectedCity.coords.lng + 180;
    if (antLng > 180) antLng -= 360;

    // Find closest city in our DB to that point
    let closest = CITIES[0];
    let minDist = Infinity;

    CITIES.forEach(c => {
       if (c.id === selectedCity.id) return;
       const dist = Math.sqrt(Math.pow(c.coords.lat - antLat, 2) + Math.pow(c.coords.lng - antLng, 2));
       if (dist < minDist) {
         minDist = dist;
         closest = c;
       }
    });

    setVersusCity(closest);
    
    // Fetch Comparison
    const compText = await geminiService.getComparison(selectedCity.name, closest.name);
    setComparisonText(compText);
  };

  // --- Effects ---

  useEffect(() => {
    if (!showIntro) {
      fetchNarrative();
    }
  }, [selectedCity, activePersona, showIntro]);

  // --- Render ---

  return (
    <div className="h-screen w-screen overflow-hidden bg-sci-bg text-slate-200 relative">
      
      {/* Intro Overlay */}
      {showIntro && (
        <IntroSequence onComplete={() => setShowIntro(false)} />
      )}

      {/* Main App */}
      {!showIntro && (
        <div className="flex h-full animate-in fade-in duration-1000">
          
          {/* Main Layout */}
          <div className="flex-1 relative group">
            <GlobeView 
              selectedCity={selectedCity} 
              onCitySelect={handleCitySelect} 
            />
            
            {/* Header Overlay */}
            <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start pointer-events-none">
               <div className="bg-black/60 backdrop-blur border border-slate-700 p-2 rounded flex gap-3 pointer-events-auto">
                 <Globe2 className="text-neon-cyan" />
                 <div>
                   <h1 className="font-display text-lg leading-none text-white">BREATH OF AGES</h1>
                   <div className="text-[10px] font-mono text-neon-cyan/70">MISSION CONTROL // ONLINE</div>
                 </div>
               </div>

               <div className="flex flex-col items-end gap-2 pointer-events-auto">
                 <div className="flex items-center gap-2 bg-black/60 backdrop-blur p-2 rounded border border-slate-700">
                   <Key size={14} className={apiKey ? "text-neon-green" : "text-slate-500"} />
                   <input 
                      type="password" 
                      placeholder="GEMINI KEY (OPTIONAL)"
                      className="bg-transparent border-none text-xs w-32 focus:outline-none font-mono"
                      value={apiKey}
                      onChange={(e) => handleApiKeyChange(e.target.value)}
                   />
                 </div>
                 {selectedCity.id === 'delhi' && (
                   <button 
                     onClick={() => setShowDeepDive(true)}
                     className="bg-neon-cyan text-black font-bold px-4 py-2 rounded font-display hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,242,234,0.4)]"
                   >
                     OPEN DELHI DEEP DIVE
                   </button>
                 )}
               </div>
            </div>

            {/* FLOATING ACTION POPUP for Selected City */}
            {/* This satisfies the "different pop up" request to streamline antipode selection */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
               <div className="bg-black/80 backdrop-blur-md border border-neon-cyan/40 p-4 rounded-lg shadow-[0_0_30px_rgba(0,242,234,0.15)] flex items-center gap-6 pointer-events-auto transform transition-all hover:scale-105">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-400">ACTIVE SECTOR</span>
                    <span className="text-xl font-display text-white">{selectedCity.name.toUpperCase()}</span>
                    <span className="text-xs text-neon-green font-bold">AQI: {selectedCity.currentAqi}</span>
                  </div>

                  <div className="h-8 w-px bg-slate-700 mx-2"></div>

                  <button 
                    onClick={handleVersusMode}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-neon-cyan hover:text-black text-neon-cyan px-4 py-2 rounded border border-neon-cyan/30 transition-all font-display text-xs tracking-wider"
                  >
                    <Target size={16} />
                    {versusCity ? "RESET TARGET" : "COMPARE ANTIPODE"}
                  </button>
               </div>
            </div>

          </div>

          {/* Sidebar HUD */}
          <div className="w-96 bg-sci-bg/90 backdrop-blur-xl border-l border-slate-800 p-4 z-20 shadow-2xl">
             <Dashboard 
                selectedCity={selectedCity}
                narrative={narrative}
                isLoading={loadingNarrative}
                activePersona={activePersona}
                onPersonaChange={setActivePersona}
                onVersusMode={handleVersusMode}
                versusCity={versusCity}
                comparisonText={comparisonText}
             />
          </div>
        </div>
      )}

      {/* Deep Dive Modal */}
      {showDeepDive && (
        <DelhiDeepDive onClose={() => setShowDeepDive(false)} />
      )}

    </div>
  );
};

export default App;