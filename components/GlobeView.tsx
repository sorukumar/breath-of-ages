import React, { useEffect, useRef, useMemo, useState } from 'react';
import Globe, { GlobeMethods } from 'react-globe.gl';
import { CITIES } from '../constants';
import { CityProfile } from '../types';

interface GlobeViewProps {
  onCitySelect: (city: CityProfile) => void;
  selectedCity?: CityProfile;
}

// Cities that should always have visible labels to orient the user
const KEY_CITIES = ['london', 'delhi', 'beijing', 'la', 'ny', 'tokyo', 'moscow', 'sao_paulo', 'cairo', 'sydney'];

const GlobeView: React.FC<GlobeViewProps> = ({ onCitySelect, selectedCity }) => {
  const globeEl = useRef<GlobeMethods | undefined>(undefined);
  const [hoveredCity, setHoveredCity] = useState<CityProfile | null>(null);

  const globeData = useMemo(() => {
    return CITIES.map(city => {
      // Data Sanitization
      const safeAqi = typeof city.currentAqi === 'number' ? city.currentAqi : 0;
      const safeLat = typeof city.coords?.lat === 'number' ? city.coords.lat : 0;
      const safeLng = typeof city.coords?.lng === 'number' ? city.coords.lng : 0;
      
      // Color Logic
      let color = '#0aff60'; // Mint
      if (city.isPole) color = '#ffffff';
      else if (safeAqi > 300) color = '#ff0055';
      else if (safeAqi > 150) color = '#ff0000';
      else if (safeAqi > 100) color = '#ffaa00';
      else if (safeAqi > 50) color = '#ffff00';

      return {
        ...city,
        lat: safeLat,
        lng: safeLng,
        // SIZE LOGIC:
        // 1. Poles are now based on their real AQI (very low), so the bar is tiny.
        // 2. We use a minimum height of 0.02 so nothing is totally invisible.
        size: Math.max(0.02, safeAqi / 800), 
        color,
        label: city.name,
      };
    });
  }, []);

  useEffect(() => {
    // Initial Auto-rotate setup
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
    }
  }, []);

  // UX ENHANCEMENT: "Sticky Hover"
  // When user hovers over a data point, pause rotation to allow for precision clicking.
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = !hoveredCity;
    }
  }, [hoveredCity]);

  useEffect(() => {
    if (selectedCity && globeEl.current) {
      globeEl.current.pointOfView({
        lat: selectedCity.coords.lat,
        lng: selectedCity.coords.lng,
        altitude: 2.5
      }, 1000);
    }
  }, [selectedCity]);

  return (
    <div className="w-full h-full bg-black relative">
       <div className="absolute top-4 left-4 z-10 pointer-events-none">
          <div className="text-[10px] font-mono text-neon-cyan border border-neon-cyan/20 bg-black/50 px-2 py-1 inline-block">
             HOLO-GLOBE // RENDER_MODE: ALTITUDE_AQI // {CITIES.length} NODES
          </div>
       </div>
       <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        
        // POINTS
        pointsData={globeData}
        pointAltitude="size"
        pointColor="color"
        // HIGHLIGHT POLES: Make the base dot significantly larger for poles to act as a beacon
        // even though the altitude bar is short (low AQI).
        pointRadius={(d: any) => d.isPole ? 1.5 : 0.4}
        pointsMerge={false} // Disabled merge to allow individual radius dynamic styling if needed
        onPointClick={(point: any) => onCitySelect(point)}
        onPointHover={(point: any) => setHoveredCity(point || null)}
        
        // TOOLTIP
        pointLabel={(city: any) => `
          <div style="
            background: rgba(0, 0, 0, 0.85); 
            color: #00f2ea; 
            padding: 4px 8px; 
            font-family: 'JetBrains Mono', monospace; 
            font-size: 12px; 
            border: 1px solid #00f2ea;
            border-radius: 4px;
            box-shadow: 0 0 10px rgba(0, 242, 234, 0.2);
          ">
            <span style="font-weight: bold; color: white;">${city.name}</span><br/>
            AQI_LEVEL: ${city.currentAqi}
          </div>
        `}

        // LABELS
        labelsData={globeData}
        labelLat="lat"
        labelLng="lng"
        labelText="label"
        // VISIBILITY LOGIC:
        // 1. Selected or Hovered = Large Label (1.5)
        // 2. Key Cities (London, Delhi, etc) = Medium Label (0.8)
        // 3. Others = Hidden (0)
        labelSize={(city: any) => {
          const isSelected = city.id === selectedCity?.id;
          const isHovered = city.id === hoveredCity?.id;
          const isKey = KEY_CITIES.includes(city.id);

          if (isSelected || isHovered) return 1.5;
          if (isKey) return 0.8;
          return 0;
        }}
        labelDotRadius={0.3}
        // STYLE LOGIC:
        // Selected/Hovered = Neon Cyan (Active)
        // Passive Key Cities = White/Transparent (Passive)
        labelColor={(city: any) => {
            const isSelected = city.id === selectedCity?.id;
            const isHovered = city.id === hoveredCity?.id;
            return (isSelected || isHovered) ? "rgba(0, 242, 234, 1)" : "rgba(255, 255, 255, 0.6)";
        }}
        labelResolution={2}
        
        // ATMOSPHERE
        atmosphereColor="#00f2ea"
        atmosphereAltitude={0.15}
      />
    </div>
  );
};

export default GlobeView;