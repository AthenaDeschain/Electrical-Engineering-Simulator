import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { CircuitComponent, Wire } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-2.5-flash';

export const analyzeCircuit = async (
  components: CircuitComponent[],
  wires: Wire[],
  query: string
): Promise<string> => {
  if (!apiKey) return "Error: API Key is missing.";

  // Serialize circuit state to a readable format for the LLM
  const circuitDescription = `
    Components:
    ${components.map(c => `- ${c.label} (${c.type}): Value ${c.value} at (${c.x}, ${c.y}) rotated ${c.rotation}deg`).join('\n')}

    Wires/Connections:
    ${wires.map(w => `- From (${w.start.x}, ${w.start.y}) to (${w.end.x}, ${w.end.y})`).join('\n')}
  `;

  const prompt = `
    You are an expert Electrical Engineer and Circuit Designer assistant.
    Analyze the following circuit schematic representation.
    
    Context:
    ${circuitDescription}

    User Question: ${query}

    Provide a concise, technical, yet easy-to-understand answer. 
    If the user asks for calculations, show your work briefly.
    If the circuit has potential issues (short circuits, open loops, dangerous configurations), point them out.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error analyzing the circuit. Please try again.";
  }
};

export const generateComponentValues = async (
  description: string
): Promise<string> => {
    if (!apiKey) return "Error: API Key is missing.";
    
    const prompt = `
      User wants to design a circuit: "${description}".
      Suggest a list of standard components and their values (Resistors, Capacitors, etc.) that would be appropriate for this design.
      Format the output as a simple list.
    `;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
        });
        return response.text || "No recommendations found.";
      } catch (error) {
        return "Error generating suggestions.";
      }
}
