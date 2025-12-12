import { CityProfile, IntroPoint, BatonEvent, PersonaType } from './types';

// --- CONFIGURATION ---
export const SIMULATION_SPEED_FAST = 2;
export const SIMULATION_SPEED_SLOW = 0.2;

// --- INTRO TIMELINE ---
export const INTRO_TIMELINE: IntroPoint[] = [
  { year: 1000, intensity: 5, label: "Pristine Era" },
  { year: 1200, intensity: 8 },
  { year: 1400, intensity: 10 },
  { year: 1600, intensity: 15, label: "Wood Burning" },
  { year: 1750, intensity: 25, label: "Ind. Rev. Begins" },
  { year: 1800, intensity: 40 },
  { year: 1850, intensity: 65, label: "Coal Dominance" },
  { year: 1900, intensity: 55 },
  { year: 1920, intensity: 60 },
  { year: 1940, intensity: 75, label: "Wartime Industry" },
  { year: 1950, intensity: 80 },
  { year: 1952, intensity: 95, label: "Great Smog" },
  { year: 1960, intensity: 70 },
  { year: 1970, intensity: 85, label: "Auto Boom" },
  { year: 1980, intensity: 75 },
  { year: 1990, intensity: 80 },
  { year: 2000, intensity: 88, label: "Asian Industrialization" },
  { year: 2008, intensity: 92 },
  { year: 2013, intensity: 98, label: "Airpocalypse" },
  { year: 2018, intensity: 90 },
  { year: 2020, intensity: 70, label: "Lockdown Dip" },
  { year: 2024, intensity: 96, label: "Current Crisis" },
];

export const BATON_EVENTS: BatonEvent[] = [
  { year: 1850, city: "London", title: "The Coal Hearth", description: "The birthplace of industrial smog. Coal fires turn the sky yellow.", color: "#ffaa00" },
  { year: 1950, city: "Los Angeles", title: "Photochemical Haze", description: "The automobile era creates a new, toxic atmospheric chemistry.", color: "#ff0055" },
  { year: 2000, city: "Beijing", title: "The Factory of the World", description: "Rapid manufacturing shifts the pollution epicenter East.", color: "#ff0000" },
  { year: 2024, city: "New Delhi", title: "The Current Challenge", description: "A complex mix of geography, crop burning, and development.", color: "#9900ff" },
];

// --- CITIES DATASET (100+ ENTRIES) ---
export const CITIES: CityProfile[] = [
  // SPECIAL
  { id: 'north_pole', name: 'North Pole', country: 'Arctic', coords: { lat: 90, lng: 0 }, currentAqi: 5, isPole: true },
  { id: 'south_pole', name: 'South Pole', country: 'Antarctica', coords: { lat: -90, lng: 0 }, currentAqi: 2, isPole: true },
  
  // HEROES
  { id: 'delhi', name: 'New Delhi', country: 'India', coords: { lat: 28.6139, lng: 77.2090 }, currentAqi: 320 },
  { id: 'beijing', name: 'Beijing', country: 'China', coords: { lat: 39.9042, lng: 116.4074 }, currentAqi: 145 },
  { id: 'london', name: 'London', country: 'UK', coords: { lat: 51.5074, lng: -0.1278 }, currentAqi: 35 },
  { id: 'la', name: 'Los Angeles', country: 'USA', coords: { lat: 34.0522, lng: -118.2437 }, currentAqi: 65 },
  { id: 'ny', name: 'New York', country: 'USA', coords: { lat: 40.7128, lng: -74.0060 }, currentAqi: 45 },

  // SOUTH ASIA
  { id: 'mumbai', name: 'Mumbai', country: 'India', coords: { lat: 19.0760, lng: 72.8777 }, currentAqi: 160 },
  { id: 'kolkata', name: 'Kolkata', country: 'India', coords: { lat: 22.5726, lng: 88.3639 }, currentAqi: 180 },
  { id: 'chennai', name: 'Chennai', country: 'India', coords: { lat: 13.0827, lng: 80.2707 }, currentAqi: 90 },
  { id: 'bangalore', name: 'Bangalore', country: 'India', coords: { lat: 12.9716, lng: 77.5946 }, currentAqi: 85 },
  { id: 'dhaka', name: 'Dhaka', country: 'Bangladesh', coords: { lat: 23.8103, lng: 90.4125 }, currentAqi: 240 },
  { id: 'karachi', name: 'Karachi', country: 'Pakistan', coords: { lat: 24.8607, lng: 67.0011 }, currentAqi: 170 },
  { id: 'lahore', name: 'Lahore', country: 'Pakistan', coords: { lat: 31.5204, lng: 74.3587 }, currentAqi: 280 },
  { id: 'islamabad', name: 'Islamabad', country: 'Pakistan', coords: { lat: 33.6844, lng: 73.0479 }, currentAqi: 120 },
  { id: 'kathmandu', name: 'Kathmandu', country: 'Nepal', coords: { lat: 27.7172, lng: 85.3240 }, currentAqi: 155 },
  { id: 'colombo', name: 'Colombo', country: 'Sri Lanka', coords: { lat: 6.9271, lng: 79.8612 }, currentAqi: 60 },

  // EAST ASIA
  { id: 'shanghai', name: 'Shanghai', country: 'China', coords: { lat: 31.2304, lng: 121.4737 }, currentAqi: 110 },
  { id: 'guangzhou', name: 'Guangzhou', country: 'China', coords: { lat: 23.1291, lng: 113.2644 }, currentAqi: 95 },
  { id: 'shenzhen', name: 'Shenzhen', country: 'China', coords: { lat: 22.5431, lng: 114.0579 }, currentAqi: 80 },
  { id: 'chengdu', name: 'Chengdu', country: 'China', coords: { lat: 30.5728, lng: 104.0668 }, currentAqi: 130 },
  { id: 'xian', name: 'Xi\'an', country: 'China', coords: { lat: 34.3416, lng: 108.9398 }, currentAqi: 140 },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', coords: { lat: 35.6762, lng: 139.6503 }, currentAqi: 40 },
  { id: 'osaka', name: 'Osaka', country: 'Japan', coords: { lat: 34.6937, lng: 135.5023 }, currentAqi: 45 },
  { id: 'seoul', name: 'Seoul', country: 'South Korea', coords: { lat: 37.5665, lng: 126.9780 }, currentAqi: 85 },
  { id: 'busan', name: 'Busan', country: 'South Korea', coords: { lat: 35.1796, lng: 129.0756 }, currentAqi: 70 },
  { id: 'taipei', name: 'Taipei', country: 'Taiwan', coords: { lat: 25.0330, lng: 121.5654 }, currentAqi: 55 },
  { id: 'ulaanbaatar', name: 'Ulaanbaatar', country: 'Mongolia', coords: { lat: 47.9181, lng: 106.9176 }, currentAqi: 190 },

  // SE ASIA
  { id: 'bangkok', name: 'Bangkok', country: 'Thailand', coords: { lat: 13.7563, lng: 100.5018 }, currentAqi: 110 },
  { id: 'chiang_mai', name: 'Chiang Mai', country: 'Thailand', coords: { lat: 18.7883, lng: 98.9853 }, currentAqi: 140 },
  { id: 'hanoi', name: 'Hanoi', country: 'Vietnam', coords: { lat: 21.0285, lng: 105.8542 }, currentAqi: 155 },
  { id: 'ho_chi_minh', name: 'Ho Chi Minh City', country: 'Vietnam', coords: { lat: 10.8231, lng: 106.6297 }, currentAqi: 100 },
  { id: 'jakarta', name: 'Jakarta', country: 'Indonesia', coords: { lat: -6.2088, lng: 106.8456 }, currentAqi: 160 },
  { id: 'manila', name: 'Manila', country: 'Philippines', coords: { lat: 14.5995, lng: 120.9842 }, currentAqi: 90 },
  { id: 'kuala_lumpur', name: 'Kuala Lumpur', country: 'Malaysia', coords: { lat: 3.1390, lng: 101.6869 }, currentAqi: 75 },
  { id: 'singapore', name: 'Singapore', country: 'Singapore', coords: { lat: 1.3521, lng: 103.8198 }, currentAqi: 50 },
  { id: 'yangon', name: 'Yangon', country: 'Myanmar', coords: { lat: 16.8409, lng: 96.1735 }, currentAqi: 115 },

  // MIDDLE EAST
  { id: 'dubai', name: 'Dubai', country: 'UAE', coords: { lat: 25.2048, lng: 55.2708 }, currentAqi: 90 },
  { id: 'abu_dhabi', name: 'Abu Dhabi', country: 'UAE', coords: { lat: 24.4539, lng: 54.3773 }, currentAqi: 85 },
  { id: 'riyadh', name: 'Riyadh', country: 'Saudi Arabia', coords: { lat: 24.7136, lng: 46.6753 }, currentAqi: 100 },
  { id: 'tehran', name: 'Tehran', country: 'Iran', coords: { lat: 35.6892, lng: 51.3890 }, currentAqi: 130 },
  { id: 'baghdad', name: 'Baghdad', country: 'Iraq', coords: { lat: 33.3152, lng: 44.3661 }, currentAqi: 150 },
  { id: 'doha', name: 'Doha', country: 'Qatar', coords: { lat: 25.2854, lng: 51.5310 }, currentAqi: 110 },
  { id: 'tel_aviv', name: 'Tel Aviv', country: 'Israel', coords: { lat: 32.0853, lng: 34.7818 }, currentAqi: 55 },
  { id: 'istanbul', name: 'Istanbul', country: 'Turkey', coords: { lat: 41.0082, lng: 28.9784 }, currentAqi: 75 },

  // EUROPE
  { id: 'paris', name: 'Paris', country: 'France', coords: { lat: 48.8566, lng: 2.3522 }, currentAqi: 40 },
  { id: 'berlin', name: 'Berlin', country: 'Germany', coords: { lat: 52.5200, lng: 13.4050 }, currentAqi: 30 },
  { id: 'rome', name: 'Rome', country: 'Italy', coords: { lat: 41.9028, lng: 12.4964 }, currentAqi: 50 },
  { id: 'madrid', name: 'Madrid', country: 'Spain', coords: { lat: 40.4168, lng: -3.7038 }, currentAqi: 45 },
  { id: 'amsterdam', name: 'Amsterdam', country: 'Netherlands', coords: { lat: 52.3676, lng: 4.9041 }, currentAqi: 25 },
  { id: 'brussels', name: 'Brussels', country: 'Belgium', coords: { lat: 50.8503, lng: 4.3517 }, currentAqi: 35 },
  { id: 'vienna', name: 'Vienna', country: 'Austria', coords: { lat: 48.2082, lng: 16.3738 }, currentAqi: 30 },
  { id: 'prague', name: 'Prague', country: 'Czech Republic', coords: { lat: 50.0755, lng: 14.4378 }, currentAqi: 40 },
  { id: 'warsaw', name: 'Warsaw', country: 'Poland', coords: { lat: 52.2297, lng: 21.0122 }, currentAqi: 65 },
  { id: 'moscow', name: 'Moscow', country: 'Russia', coords: { lat: 55.7558, lng: 37.6173 }, currentAqi: 45 },
  { id: 'athens', name: 'Athens', country: 'Greece', coords: { lat: 37.9838, lng: 23.7275 }, currentAqi: 55 },
  { id: 'stockholm', name: 'Stockholm', country: 'Sweden', coords: { lat: 59.3293, lng: 18.0686 }, currentAqi: 15 },
  { id: 'oslo', name: 'Oslo', country: 'Norway', coords: { lat: 59.9139, lng: 10.7522 }, currentAqi: 10 },
  { id: 'helsinki', name: 'Helsinki', country: 'Finland', coords: { lat: 60.1699, lng: 24.9384 }, currentAqi: 12 },

  // NORTH AMERICA
  { id: 'chicago', name: 'Chicago', country: 'USA', coords: { lat: 41.8781, lng: -87.6298 }, currentAqi: 40 },
  { id: 'houston', name: 'Houston', country: 'USA', coords: { lat: 29.7604, lng: -95.3698 }, currentAqi: 55 },
  { id: 'phoenix', name: 'Phoenix', country: 'USA', coords: { lat: 33.4484, lng: -112.0740 }, currentAqi: 60 },
  { id: 'san_francisco', name: 'San Francisco', country: 'USA', coords: { lat: 37.7749, lng: -122.4194 }, currentAqi: 35 },
  { id: 'seattle', name: 'Seattle', country: 'USA', coords: { lat: 47.6062, lng: -122.3321 }, currentAqi: 25 },
  { id: 'toronto', name: 'Toronto', country: 'Canada', coords: { lat: 43.6510, lng: -79.3470 }, currentAqi: 25 },
  { id: 'vancouver', name: 'Vancouver', country: 'Canada', coords: { lat: 49.2827, lng: -123.1207 }, currentAqi: 15 },
  { id: 'montreal', name: 'Montreal', country: 'Canada', coords: { lat: 45.5017, lng: -73.5673 }, currentAqi: 20 },
  { id: 'mexico_city', name: 'Mexico City', country: 'Mexico', coords: { lat: 19.4326, lng: -99.1332 }, currentAqi: 110 },
  { id: 'guadalajara', name: 'Guadalajara', country: 'Mexico', coords: { lat: 20.6597, lng: -103.3496 }, currentAqi: 90 },

  // SOUTH AMERICA
  { id: 'sao_paulo', name: 'Sao Paulo', country: 'Brazil', coords: { lat: -23.5505, lng: -46.6333 }, currentAqi: 70 },
  { id: 'rio', name: 'Rio de Janeiro', country: 'Brazil', coords: { lat: -22.9068, lng: -43.1729 }, currentAqi: 55 },
  { id: 'buenos_aires', name: 'Buenos Aires', country: 'Argentina', coords: { lat: -34.6037, lng: -58.3816 }, currentAqi: 40 },
  { id: 'santiago', name: 'Santiago', country: 'Chile', coords: { lat: -33.4489, lng: -70.6693 }, currentAqi: 95 },
  { id: 'lima', name: 'Lima', country: 'Peru', coords: { lat: -12.0464, lng: -77.0428 }, currentAqi: 85 },
  { id: 'bogota', name: 'Bogota', country: 'Colombia', coords: { lat: 4.7110, lng: -74.0721 }, currentAqi: 50 },
  { id: 'caracas', name: 'Caracas', country: 'Venezuela', coords: { lat: 10.4806, lng: -66.9036 }, currentAqi: 45 },
  { id: 'quito', name: 'Quito', country: 'Ecuador', coords: { lat: -0.1807, lng: -78.4678 }, currentAqi: 40 },

  // AFRICA
  { id: 'cairo', name: 'Cairo', country: 'Egypt', coords: { lat: 30.0444, lng: 31.2357 }, currentAqi: 140 },
  { id: 'lagos', name: 'Lagos', country: 'Nigeria', coords: { lat: 6.5244, lng: 3.3792 }, currentAqi: 130 },
  { id: 'johannesburg', name: 'Johannesburg', country: 'South Africa', coords: { lat: -26.2041, lng: 28.0473 }, currentAqi: 60 },
  { id: 'cape_town', name: 'Cape Town', country: 'South Africa', coords: { lat: -33.9249, lng: 18.4241 }, currentAqi: 30 },
  { id: 'nairobi', name: 'Nairobi', country: 'Kenya', coords: { lat: -1.2921, lng: 36.8219 }, currentAqi: 55 },
  { id: 'addis_ababa', name: 'Addis Ababa', country: 'Ethiopia', coords: { lat: 9.0331, lng: 38.7444 }, currentAqi: 65 },
  { id: 'casablanca', name: 'Casablanca', country: 'Morocco', coords: { lat: 33.5731, lng: -7.5898 }, currentAqi: 50 },
  { id: 'accra', name: 'Accra', country: 'Ghana', coords: { lat: 5.6037, lng: -0.1870 }, currentAqi: 80 },

  // OCEANIA
  { id: 'sydney', name: 'Sydney', country: 'Australia', coords: { lat: -33.8688, lng: 151.2093 }, currentAqi: 20 },
  { id: 'melbourne', name: 'Melbourne', country: 'Australia', coords: { lat: -37.8136, lng: 144.9631 }, currentAqi: 22 },
  { id: 'brisbane', name: 'Brisbane', country: 'Australia', coords: { lat: -27.4698, lng: 153.0251 }, currentAqi: 25 },
  { id: 'perth', name: 'Perth', country: 'Australia', coords: { lat: -31.9505, lng: 115.8605 }, currentAqi: 18 },
  { id: 'auckland', name: 'Auckland', country: 'New Zealand', coords: { lat: -36.8485, lng: 174.7633 }, currentAqi: 15 },
  { id: 'christchurch', name: 'Christchurch', country: 'New Zealand', coords: { lat: -43.5320, lng: 172.6362 }, currentAqi: 15 },
  { id: 'wellington', name: 'Wellington', country: 'New Zealand', coords: { lat: -41.2865, lng: 174.7762 }, currentAqi: 12 },
];

export const HISTORICAL_DATA_DELHI = [
  { year: 1950, value: 45, type: 'real' },
  { year: 1960, value: 55, type: 'real' },
  { year: 1970, value: 70, type: 'real' },
  { year: 1980, value: 100, type: 'real' },
  { year: 1990, value: 140, type: 'real' },
  { year: 2000, value: 200, type: 'real' },
  { year: 2005, value: 240, type: 'real' },
  { year: 2010, value: 280, type: 'real' },
  { year: 2015, value: 350, type: 'real' },
  { year: 2018, value: 380, type: 'real' },
  { year: 2020, value: 250, type: 'real' },
  { year: 2022, value: 310, type: 'real' },
  { year: 2024, value: 320, type: 'real' },
];

export const SIMULATION_NARRATIVES: Record<string, Record<PersonaType, string>> = {
  default: {
    SCIENTIST: "Atmospheric particulate matter (PM2.5) concentrations are within expected variances for this latitude and industrial density.",
    HISTORIAN: "This region has seen a steady progression of urbanization over the last century, mirroring global trends.",
    FUTURIST: "Projected models indicate a potential 15% reduction in pollutants by 2040 if current green policies persist.",
    GUARDIAN: "The sky here is heavy, but not without hope. It is another chapter in humanity's struggle for breath."
  },
  delhi: {
    SCIENTIST: "Critical levels of PM2.5 and PM10 detected. Primary contributors: vehicular emissions (40%), dust (25%), and seasonal crop residue burning.",
    HISTORIAN: "Unlike London's coal fog, Delhi's crisis is a modern convergence of rapid population growth and geographic entrapment in the Indo-Gangetic Plain.",
    FUTURIST: "Without intervention, habitable windows may shrink. However, electric mobility adoption rates suggest a potential turnaround by 2035.",
    GUARDIAN: "Delhi now holds the Smog Baton. It is not a mark of shame, but a challenge. The world watches to see how this ancient capital solves a modern riddle."
  },
  london: {
    SCIENTIST: "Current AQI averages 35. Historical analysis shows a 90% reduction in sulfur dioxide since 1952.",
    HISTORIAN: "London passed the baton long ago. The Clean Air Act of 1956 remains the legislative blueprint for the world.",
    FUTURIST: "Ultra Low Emission Zones (ULEZ) are the prototype for future urban centers. The air is reclaimed.",
    GUARDIAN: "The fog has lifted, revealing a city that learned its lesson. London is proof that the sky can be scrubbed clean."
  }
};
