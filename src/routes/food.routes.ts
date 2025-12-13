import { Router } from "express";
import { createFoodFromSentence } from "../controllers/food.controller";
import { getFoods, editFood, removeFood } from "../controllers/food.crud.controller";

const router = Router();

router.post("/createFoodFromSentence", createFoodFromSentence);
router.get("/", getFoods);
router.put("/:foodId", editFood);
router.delete("/:foodId", removeFood);

export default router;
