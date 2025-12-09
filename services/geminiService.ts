import { GoogleGenAI } from "@google/genai";

export async function generateWittyComment(platformNames: string[]): Promise<string> {
  if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
    const platforms = platformNames.join(' y ');
    return `¡Felicidades a los fans de ${platforms}! Parece que son los reyes de la clase.`;
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    let prompt: string;
    if (platformNames.length > 1) {
      const platforms = platformNames.slice(0, -1).join(', ') + ' y ' + platformNames.slice(-1);
      prompt = `Genera un comentario corto, divertido y un poco ingenioso de una sola frase sobre por qué ${platforms} empataron como las redes sociales favoritas de una clase. Sé creativo y amigable. El comentario debe estar en español. Solo quiero la frase no agregues otro comentario`;
    } else {
      prompt = `Genera un comentario corto, divertido y un poco ingenioso de una sola frase sobre por qué ${platformNames[0]} es la red social favorita de una clase. Sé creativo y amigable. El comentario debe estar en español. Solo quiero la frase no agregues otro comentario`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error al generar comentario con Gemini:", error);
    const platforms = platformNames.join(' y ');
    return `¡Vaya! ${platforms} es tan popular que hasta la IA se quedó sin palabras. ¡Felicidades!`;
  }
}