import { Router } from "express";

import { listRecipes , getRecipe , createRecipe , deleteRecipe} from "../controllers/recipe.controller";
export const recipeRouter = Router();

recipeRouter.get("/", listRecipes);
recipeRouter.get("/:id", getRecipe);
recipeRouter.post("/", createRecipe);
recipeRouter.delete("/:id", deleteRecipe);