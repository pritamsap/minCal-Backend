import OpenAI from "openai";
import dotenv from "dotenv";
import { dynamo } from "../config/dynamo";
import { Food } from "../models/food";
import crypto from "crypto";

dotenv.config();

// const configuration = new Configuration({
//   apiKey: process.env.OPENAI_API_KEY,
// });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const parseFoodSentence = async (sentence: string): Promise<Food> => {
  // Prompt: ask AI to return **one aggregated food object**
  const prompt = `
Given the sentence: "${sentence}"
Return a single JSON object with total calories, protein, carbs, and fat.
Format:
{
  "calories": number,
  "protein": number,
  "carbs": number,
  "fat": number
}
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-5-nano",
    messages: [{ role: "user", content: prompt }],
    temperature: 1,
  });

  const text = completion.choices[0].message?.content || "{}";

  let food: Food = {
    foodId: crypto.randomUUID(),
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    createdAt: new Date().toISOString(),
  };

  try {
    const parsed = JSON.parse(text);
    food = {
      ...food,
      calories: parsed.calories || 0,
      protein: parsed.protein || 0,
      carbs: parsed.carbs || 0,
      fat: parsed.fat || 0,
    };
  } catch (e) {
    console.error("Failed to parse AI response:", e);
  }

  // Save meal to DynamoDB
  await dynamo
    .put({
      TableName: process.env.DYNAMO_TABLE_FOOD!,
      Item: food,
    })
    .promise();

  return food;
};


