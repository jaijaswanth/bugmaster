
import { GoogleGenAI, Type } from "@google/genai";

// Compliance: Re-initialize GoogleGenAI inside functions to ensure latest API key usage
export const detectDuplicateBug = async (newTitle: string, existingBugs: { title: string, id: string }[]) => {
  if (!process.env.API_KEY) return null;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Compare the following bug title: "${newTitle}" with this list of existing bug titles:
    ${existingBugs.map(b => `- ${b.title} (ID: ${b.id})`).join('\n')}
    
    Return a JSON object indicating if there is a likely duplicate.
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isDuplicate: { type: Type.BOOLEAN },
          duplicateId: { type: Type.STRING },
          confidence: { type: Type.NUMBER, description: "0 to 1 score" },
          reason: { type: Type.STRING }
        },
        required: ["isDuplicate", "confidence", "reason"]
      }
    }
  });

  try {
    // Compliance: Use the .text property directly
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return null;
  }
};

export const suggestTestCases = async (requirementTitle: string, requirementDesc: string) => {
  if (!process.env.API_KEY) return null;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on the requirement: "${requirementTitle}" - ${requirementDesc}, generate 3 manual test cases.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            steps: { type: Type.ARRAY, items: { type: Type.STRING } },
            expectedResult: { type: Type.STRING },
            priority: { type: Type.STRING, enum: ["P1", "P2", "P3"] }
          }
        }
      }
    }
  });

  try {
    // Compliance: Use the .text property directly
    return JSON.parse(response.text || '[]');
  } catch (e) {
    return null;
  }
};
