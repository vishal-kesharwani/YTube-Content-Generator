// services/scriptService.ts
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY, // Make sure this is in your .env
});

export const generateScriptContent = async ({
  idea,
  type,
  tone,
  duration,
}: {
  idea: string;
  type: "Short" | "Long";
  tone?: string;
  duration?: number;
}) => {
  // Construct the prompt
  const prompt = `Create a ${type.toLowerCase()} script based on this idea: "${idea}".` +
                 (tone ? ` Tone: ${tone}.` : "") +
                 (duration ? ` Duration: ${duration} minutes.` : "");

  // Call GPT chat completion API
  const completion = await client.chat.completions.create({
    model: "openai/gpt-4o",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  // Return the text from GPT
  return completion.choices[0].message?.content || "";
};
