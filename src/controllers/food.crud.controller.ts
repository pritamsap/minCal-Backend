import { Request, Response } from "express";
import { getAllFoods, updateFood, deleteFood } from "../services/food.crud.service";

// Get all Foods
export const getFoods = async (_: Request, res: Response) => {
  const foods = await getAllFoods();
  res.json(foods);
};

// Update a food
export const editFood = async (req: Request, res: Response) => {
  const { foodId } = req.params;
  await updateFood(foodId, req.body);
  res.json({ success: true });
};

// Delete a food
export const removeFood = async (req: Request, res: Response) => {
  const { foodId } = req.params;
  await deleteFood(foodId);
  res.json({ success: true });
};
