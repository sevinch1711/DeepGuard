import { GoogleGenAI, Type } from "@google/genai";
import { DeepfakeAnalysisResult } from "../types";

// Initialize the Gemini client
const getAiClient = () => {
  // Always use process.env.API_KEY directly when initializing the client
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const analyzeMediaForDeepfake = async (
  base64Data: string,
  mimeType: string,
  language: 'en' | 'uz' | 'ru' = 'en'
): Promise<DeepfakeAnalysisResult> => {
  const ai = getAiClient();
  
  // Use gemini-3-pro-preview for complex analysis tasks
  const modelId = "gemini-3-pro-preview"; 

  // Language mapping for the prompt
  const langName = language === 'uz' ? 'Uzbek' : language === 'ru' ? 'Russian' : 'English';

  const prompt = `
    Act as a world-class Digital Forensics Expert specializing in Deepfake detection.
    Analyze the provided media (video, image, or audio) for forensic anomalies.
    
    If the input is VIDEO:
    - Perform TEMPORAL ANALYSIS (flickering, lip-sync, jitter).
    - Check for inconsistent noise patterns between frames.

    If the input is AUDIO (Voice Mode):
    - Analyze for Text-to-Speech (TTS) artifacts: unnatural breathing, robotic glottal pulses, consistent pitch flattening, or metallic artifacts.
    - Check for AI voice cloning signs.
    - Rate 'audioVisualSync' as the 'Voice Naturalness' score.

    If the input is IMAGE:
    - Look for GAN artifacts, lighting inconsistencies, and warping.

    IMPORTANT: Always provide 'frameAnomalies' scoring even for images/audio (score static/spectral anomalies).
    Provide the content for 'technicalReasoning' and 'artifacts' in ${langName} language.

    Return the result strictly in JSON format matching this schema:
    {
      "fakeProbability": number (0-100),
      "confidenceScore": number (0.0-1.0),
      "verdict": "REAL" | "FAKE" | "SUSPICIOUS",
      "artifacts": string[] (list of visual or audio anomalies),
      "technicalReasoning": string (brief technical explanation in ${langName}),
      "metadataAnalysis": {
        "hasEditTags": boolean,
        "softwareUsed": string (or null),
        "resolution": string
      },
      "frameAnomalies": {
        "lighting": number (0-10),
        "texture": number (0-10),
        "warping": number (0-10)
      },
      "videoAnalysis": {
        "temporalConsistency": number (0-10),
        "audioVisualSync": number (0-10),
        "movementNaturalness": number (0-10)
      }
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          { inlineData: { mimeType, data: base64Data } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fakeProbability: { type: Type.NUMBER },
            confidenceScore: { type: Type.NUMBER },
            verdict: { type: Type.STRING, enum: ["REAL", "FAKE", "SUSPICIOUS"] },
            artifacts: { type: Type.ARRAY, items: { type: Type.STRING } },
            technicalReasoning: { type: Type.STRING },
            metadataAnalysis: {
              type: Type.OBJECT,
              properties: {
                hasEditTags: { type: Type.BOOLEAN },
                softwareUsed: { type: Type.STRING, nullable: true },
                resolution: { type: Type.STRING }
              }
            },
            frameAnomalies: {
              type: Type.OBJECT,
              properties: {
                lighting: { type: Type.NUMBER },
                texture: { type: Type.NUMBER },
                warping: { type: Type.NUMBER }
              }
            },
            videoAnalysis: {
              type: Type.OBJECT,
              nullable: true,
              properties: {
                temporalConsistency: { type: Type.NUMBER },
                audioVisualSync: { type: Type.NUMBER },
                movementNaturalness: { type: Type.NUMBER }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      let text = response.text;
      // Handle potential markdown code blocks
      if (text.startsWith("```")) {
        text = text.replace(/^```json\s*/, "").replace(/^```\s*/, "").replace(/\s*```$/, "");
      }

      const parsed = JSON.parse(text);

      // Strict runtime object reconstruction to prevent undefined errors
      const safeResult: DeepfakeAnalysisResult = {
        fakeProbability: typeof parsed.fakeProbability === 'number' ? parsed.fakeProbability : 0,
        confidenceScore: typeof parsed.confidenceScore === 'number' ? parsed.confidenceScore : 0,
        verdict: ['REAL', 'FAKE', 'SUSPICIOUS'].includes(parsed.verdict) ? parsed.verdict : 'SUSPICIOUS',
        artifacts: Array.isArray(parsed.artifacts) ? parsed.artifacts : [],
        technicalReasoning: parsed.technicalReasoning || "Analysis complete.",
        metadataAnalysis: {
          hasEditTags: !!parsed.metadataAnalysis?.hasEditTags,
          softwareUsed: parsed.metadataAnalysis?.softwareUsed || null,
          resolution: parsed.metadataAnalysis?.resolution || "Unknown"
        },
        frameAnomalies: {
          lighting: Number(parsed.frameAnomalies?.lighting) || 0,
          texture: Number(parsed.frameAnomalies?.texture) || 0,
          warping: Number(parsed.frameAnomalies?.warping) || 0
        },
        videoAnalysis: parsed.videoAnalysis ? {
           temporalConsistency: Number(parsed.videoAnalysis.temporalConsistency) || 0,
           audioVisualSync: Number(parsed.videoAnalysis.audioVisualSync) || 0,
           movementNaturalness: Number(parsed.videoAnalysis.movementNaturalness) || 0,
        } : undefined
      };

      return safeResult;
    } else {
      throw new Error("Empty response from AI model");
    }
  } catch (error) {
    console.error("Deepfake Analysis Error:", error);
    throw error;
  }
};