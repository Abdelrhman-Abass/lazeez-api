import express from "express";
import { recipeRouter } from "./routes/recipe.routes";

export const app = express();

app.use(express.json());
app.use("/api/recipes", recipeRouter);      // router.get("/") becomes GET /api/recipes