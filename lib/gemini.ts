// @ts-ignore
import { GoogleGenerativeAI } from "@google/generative-ai";


const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateComplianceSummary(text: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  const prompt = `
  You are an AI compliance officer. Analyze the following vendor data and return:
  - Key strengths
  - Missing or risky elements
  - Overall risk level (Low / Medium / High)
  Data:
  ${text}
  `;
  const result = await model.generateContent(prompt);
  return result.response.text();
}

export async function generateRiskScore(text: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const prompt = `
  Based on the following vendor information, assign a risk score (0–100).
  A lower score means higher risk.
  Respond with only the number.
  Vendor data:
  ${text}
  `;
  const result = await model.generateContent(prompt);
  const match = result.response.text().match(/\d+/);
  return match ? parseInt(match[0]) : 50;
}
