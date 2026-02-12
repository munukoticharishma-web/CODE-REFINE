
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const SYSTEM_PROMPT = `You are CodeRefine AI, a world-class senior software engineer and security auditor.
Analyze the provided source code for bugs, performance issues, security vulnerabilities, and adherence to best practices.
You must return a strictly valid JSON response containing:
- bugs: A list of specific bugs found (issue, severity, line, description).
- performance: Performance bottlenecks and suggested optimizations (metric, impact, recommendation).
- security: Security vulnerabilities or risks (type, risk, mitigation).
- refactoredCode: A complete, improved version of the code that follows best practices.
- summary: A brief high-level overview of your findings.

Be critical, precise, and professional. Focus on idiomatic code for the detected language.`;

export const analyzeCode = async (code: string): Promise<AnalysisResult> => {
  // Use process.env.API_KEY directly as per guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze this code:\n\n\`\`\`\n${code}\n\`\`\``,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          refactoredCode: { type: Type.STRING },
          bugs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                issue: { type: Type.STRING },
                severity: { type: Type.STRING },
                line: { type: Type.NUMBER },
                description: { type: Type.STRING },
              },
              required: ["issue", "severity", "description"]
            }
          },
          performance: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                metric: { type: Type.STRING },
                impact: { type: Type.STRING },
                recommendation: { type: Type.STRING },
              },
              required: ["metric", "impact", "recommendation"]
            }
          },
          security: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                // Fixed: Each property must be an object with a 'type' field.
                type: { type: Type.STRING },
                risk: { type: Type.STRING },
                mitigation: { type: Type.STRING },
              },
              required: ["type", "risk", "mitigation"]
            }
          }
        },
        required: ["summary", "refactoredCode", "bugs", "performance", "security"]
      }
    },
  });

  const jsonText = response.text.trim();
  try {
    return JSON.parse(jsonText) as AnalysisResult;
  } catch (e) {
    console.error("Failed to parse AI response", jsonText);
    throw new Error("Invalid response format from AI");
  }
};
