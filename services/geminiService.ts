import { GoogleGenAI, Type } from '@google/genai';
import { ConversionResultData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    newFileName: {
      type: Type.STRING,
      description: "O novo nome do arquivo com a extensão correta. Por exemplo, 'foto.png' se torna 'foto.webp'."
    },
    formatDescription: {
      type: Type.STRING,
      description: "Uma breve descrição de um parágrafo do formato de destino, explicando seus usos comuns e principais características. Deve ser envolvente e informativo para o público em geral."
    }
  },
  required: ['newFileName', 'formatDescription'],
};

export const generateConversionInfo = async (originalFileName: string, targetFormat: string): Promise<ConversionResultData> => {
  const prompt = `Eu tenho uma imagem chamada "${originalFileName}". Eu quero convertê-la para o formato ${targetFormat.toUpperCase()}.
Forneça um novo nome de arquivo e uma breve descrição amigável sobre o formato ${targetFormat.toUpperCase()}.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Validate the parsed object
    if (parsedJson.newFileName && parsedJson.formatDescription) {
        return parsedJson as ConversionResultData;
    } else {
        throw new Error("A resposta da IA não contém os campos necessários.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Não foi possível obter informações de conversão do modelo de IA.");
  }
};