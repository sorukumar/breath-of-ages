import { GoogleGenAI, Type } from "@google/genai";
import { SIMULATION_NARRATIVES } from "../constants";
import { NarrativeResponse, PersonaType } from "../types";

export class GeminiService {
  private ai: GoogleGenAI | null = null;

  constructor(apiKey?: string) {
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    }
  }

  updateKey(apiKey: string) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async generateNarrative(city: string, persona: PersonaType, aqi: number): Promise<NarrativeResponse> {
    // 1. Simulation Mode (No Key or specific override)
    if (!this.ai) {
      await new Promise(r => setTimeout(r, 800)); // Fake latency
      const cityKey = city.toLowerCase().includes('delhi') ? 'delhi' : 
                      city.toLowerCase().includes('london') ? 'london' : 'default';
      
      // Generate simulated metrics based on AQI
      const dominance = Math.min(100, (aqi / 350) * 100);
      const hope = Math.max(5, 100 - dominance);

      return {
        persona,
        title: `SECTOR STATUS: ${city.toUpperCase()}`,
        content: SIMULATION_NARRATIVES[cityKey][persona],
        metrics: {
            dominance: Math.round(dominance),
            hope: Math.round(hope)
        },
        meta: { confidence: 100 }
      };
    }

    // 2. Live Mode
    try {
      const personaInstructions = {
        SCIENTIST: "You are an atmospheric data scientist. Be precise, use numbers, chemical formulas, and talk about trends.",
        HISTORIAN: "You are a historian of industrialization. Connect current air quality to historical events, laws, or economic shifts.",
        FUTURIST: "You are a speculative futurist. Extrapolate current data to 2050. Talk about technology, dystopian or utopian outcomes.",
        GUARDIAN: "You are the 'Guardian of the Atmosphere'. Poetic, dark sci-fi, philosophical. View pollution as a shared human burden."
      };

      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: `Mission Control System active. ${personaInstructions[persona]} Keep response under 40 words.`,
          temperature: 0.7,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Cinematic title (e.g. 'CRITICAL MASS', 'STABLE AIR')" },
                content: { type: Type.STRING, description: "Narrative analysis, under 40 words." },
                metrics: {
                    type: Type.OBJECT,
                    properties: {
                        dominance: { type: Type.NUMBER, description: "Smog/Pollution dominance score (0-100)" },
                        hope: { type: Type.NUMBER, description: "Recovery/Hope score (0-100)" }
                    },
                    required: ["dominance", "hope"]
                }
            },
            required: ["title", "content", "metrics"]
          }
        },
        contents: `Analyze the air quality of ${city} (AQI: ${aqi}). Provide a status report.`
      });

      const text = response.text;
      if (!text) throw new Error("No data returned");
      
      const json = JSON.parse(text);

      return {
        persona,
        title: json.title || `ANALYSIS: ${city.toUpperCase()}`,
        content: json.content || "Data stream interrupted.",
        metrics: {
            dominance: json.metrics?.dominance ?? 50,
            hope: json.metrics?.hope ?? 50
        },
        meta: { trend: 'stable' }
      };

    } catch (error) {
      console.error("Gemini Error:", error);
      return {
        persona,
        title: "UPLINK ERROR",
        content: "Atmospheric sensors offline. Reverting to local cache.",
        metrics: { dominance: 0, hope: 0 },
        meta: { confidence: 0 }
      };
    }
  }

  async getComparison(cityA: string, cityB: string): Promise<string> {
    if (!this.ai) {
        return `Simulation Comparison: ${cityA} presents a distinct atmospheric profile compared to ${cityB}, largely due to latitude and industrial density differences.`;
    }
    try {
        const response = await this.ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Compare ${cityA} and ${cityB} air quality conceptually in one sentence.`
        });
        return response.text || "Comparison data unavailable.";
    } catch (e) {
        return "Comparison uplink failed.";
    }
  }
}

export const geminiService = new GeminiService();