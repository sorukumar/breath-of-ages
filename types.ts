export interface Coordinate {
  lat: number;
  lng: number;
}

export interface HistoricalDataPoint {
  year: number;
  value: number; // AQI or Narrative Score
  type: 'narrative' | 'real'; // Narrative score (0-100) or Real AQI
}

export interface IntroPoint {
  year: number;
  intensity: number; // 0-100 scale for visual chart
  label?: string;
}

export type PersonaType = 'SCIENTIST' | 'HISTORIAN' | 'FUTURIST' | 'GUARDIAN';

export interface CityProfile {
  id: string;
  name: string;
  country: string;
  coords: Coordinate;
  currentAqi: number;
  isPole?: boolean;
}

export interface NarrativeResponse {
  persona: PersonaType;
  title: string;
  content: string;
  metrics: {
    dominance: number; // 0-100
    hope: number; // 0-100
  };
  meta?: {
    trend?: 'improving' | 'worsening' | 'stable';
    confidence?: number;
  };
}

export interface BatonEvent {
  year: number;
  city: string;
  title: string;
  description: string;
  color: string;
}