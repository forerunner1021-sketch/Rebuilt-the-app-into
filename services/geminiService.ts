import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize safe - will fail gracefully if key is missing in UI logic
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const analyzeStudioImage = async (base64Image: string, type: 'CHECK_IN' | 'CHECK_OUT'): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key is missing.");
    return "AI功能未启用 (API Key Missing)";
  }

  const prompt = type === 'CHECK_IN' 
    ? "作为影棚管理员，请检查这张照片。环境是否整洁？设备是否摆放整齐？是否有明显损坏或异常？请简要列出看到的设备。" 
    : "作为影棚管理员，请检查这张使用后的照片。地面是否有垃圾？设备是否归位？与标准整洁状态相比是否有异常？";

  try {
    // Remove header if present (e.g., "data:image/jpeg;base64,")
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64
            }
          },
          {
            text: prompt
          }
        ]
      }
    });

    return response.text || "无法生成分析结果";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "AI分析服务暂时不可用，请稍后重试。";
  }
};