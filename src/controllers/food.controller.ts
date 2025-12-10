import { Request, Response } from "express";
import { parseFoodSentence } from "../services/food.service";

export const createFoodFromSentence = async (req: Request, res: Response) => {
  try {
    const { sentence } = req.body;
    if (!sentence) {
      return res.status(400).json({ error: "Sentence is required" });
    }

    // Call service to parse sentence and get food objects
    const foods = await parseFoodSentence(sentence);

    res.json({ foods });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};
