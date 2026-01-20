
import { GoogleGenAI } from "@google/genai";

const MODEL_NAME = 'gemini-2.5-flash-image';

/**
 * Transforms an input image into a fashion model portrait.
 * @param base64Image The source image in base64 format (with or without data prefix)
 * @returns Base64 string of the result image
 */
export async function transformToModel(base64Image: string): Promise<string | null> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Strip prefix if present
  const base64Data = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

  const prompt = `
    EDITORIAL FASHION TRANSFORMATION INSTRUCTIONS:
    1. SUBJECT: Transform the person in the provided image into a handsome professional fashion model.
    2. FACE PRESERVATION: It is CRITICAL to preserve the exact facial structure, features, and original skin tone of the person in the input image. Do not change their ethnicity or core identity.
    3. OUTFIT: Dress them in luxury casual wear. This should include premium fabrics like silk, cashmere, or high-end linen.
    4. ACCESSORIES: They MUST be wearing a stylish brown cowboy kofia (a fusion of a traditional kofia and a western cowboy silhouette) and high-quality leather boots.
    5. STYLE: Editorial fashion photography. Professional studio lighting with soft shadows and high contrast. Sophisticated, masculine, and sleek.
    6. POSE: Confident, masculine model pose. 
    7. BACKGROUND: A minimalist, neutral-toned high-end studio background or an upscale urban architectural setting that complements the luxury casual aesthetic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Find the image part in candidates
    const candidate = response.candidates?.[0];
    if (candidate) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
