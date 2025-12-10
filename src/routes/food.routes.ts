import { Router } from "express";
import { createFoodFromSentence } from "../controllers/food.controller";

const router = Router();

router.post("/createFoodFromSentence", createFoodFromSentence);

export default router;
