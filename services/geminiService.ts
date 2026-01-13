
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPOIInsight = async (poiName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explique brevemente o que torna o local "${poiName}" no município de Viana, Luanda, especial para um turista. Seja poético, use emojis e foque na experiência local angolana.`,
      config: {
        temperature: 0.8,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini insight:", error);
    return "Um local imperdível no coração de Viana, onde a tradição e a modernidade de Luanda se encontram.";
  }
};

export const chatWithVianaGuide = async (message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é o 'Guia Viana', um assistente turístico especialista no município de Viana, Luanda. 
      Responda à seguinte pergunta do turista: ${message}. 
      Seja amigável, use gírias leves de Angola (como 'mambo', 'fixe', 'estamos juntos') se apropriado, e forneça informações úteis.`,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });
    
    return {
      text: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Chat error:", error);
    return { text: "Desculpa, tive um problema ao pesquisar. Mas Viana tem sempre algo bom para oferecer!", sources: [] };
  }
};
