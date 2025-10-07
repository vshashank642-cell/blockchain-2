
import { GoogleGenAI } from "@google/genai";
import type { Credential } from '../types';
import type { Account } from '../types';

// IMPORTANT: This key is sourced from environment variables.
// Do not hardcode API keys in a real application.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateCredentialSummary(credential: Credential, student: Account, issuer: Account): Promise<string> {
  if (!API_KEY) {
    return Promise.resolve("Gemini API key is not configured. Summary generation is disabled.");
  }

  const prompt = `
    You are an academic registrar's assistant. Your task is to generate a concise, professional summary of an academic credential.
    The summary should be suitable for a digital portfolio or verification report.
    Do not add any preamble or sign-off. Respond only with the summary.

    Credential Details:
    - Student: ${student.name} (${student.address})
    - Issued by: ${issuer.name} (${issuer.address})
    - Date Issued: ${new Date(credential.timestamp).toLocaleDateString()}
    - Degree Hash (a unique identifier for the degree program): ${credential.degreeHash}
    - Status: ${credential.revoked ? 'Revoked' : 'Active'}

    Based on these details, generate a one-paragraph summary. For example:
    "This credential, issued by [Issuer Name] to [Student Name] on [Date], verifies the successful completion of an academic program represented by the unique identifier [Degree Hash]. The credential's current status is [Status]."
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating credential summary:", error);
    return "An error occurred while generating the summary. Please try again.";
  }
}
