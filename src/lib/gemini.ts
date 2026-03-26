import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. AI features will not work.");
      // Return a dummy or handle it gracefully
    }
    aiInstance = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });
  }
  return aiInstance;
}

export async function diagnoseCrop(imageBuffer: string, language: string = 'English') {
  const ai = getAI();
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            text: `You are an expert agricultural consultant for East African smallholder farmers. 
            Analyze this image of a crop and:
            1. Identify the crop.
            2. Diagnose any pests, diseases, or nutrient deficiencies.
            3. Provide clear, low-cost, organic or climate-smart solutions.
            4. Respond in ${language}. 
            Keep the advice practical and localized for East Africa. Use simple language.`
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageBuffer.split(',')[1] // Remove data:image/jpeg;base64,
            }
          }
        ]
      }
    ]
  });

  const response = await model;
  return response.text;
}

export async function getPlantingAdvice(location: string, language: string = 'English') {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are an expert agricultural consultant for East African smallholder farmers.
    Based on the location "${location}" and the current season in 2026:
    1. Provide a climate-smart planting schedule for common crops in this region.
    2. Suggest drought-resistant varieties.
    3. Give advice on soil health and water conservation.
    4. Respond in ${language}.
    Keep it concise and practical.`
  });

  return response.text;
}
