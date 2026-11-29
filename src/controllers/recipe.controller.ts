import type { Request, Response } from "express";

interface Recipe {
  id: number;
  title: string;
  prepMinutes: number;
  difficulty: "EASY" | "MEDIUM" | "HARD";
}

let recipes: Recipe[] = [
  { id: 1, title: "Koshari", prepMinutes: 40, difficulty: "MEDIUM" },
  { id: 2, title: "Ful Medames", prepMinutes: 15, difficulty: "EASY" },
];
let nextId = 3;

export const listRecipes = (req: Request, res: Response) => {
  res.json(recipes);
};

export const getRecipe = (req: Request, res: Response) => {
  const recipe = recipes.find((r) => r.id === Number(req.params.id));
  if (!recipe) {
    res.status(404).json({ message: "Recipe not found" });
    return;
  }
  res.json(recipe);
};

export const createRecipe = (req: Request, res: Response) => {
  const { title, prepMinutes, difficulty } = req.body;
  const recipe: Recipe = { id: nextId++, title, prepMinutes, difficulty: difficulty ?? "EASY" };
  recipes.push(recipe);
  res.status(201).json(recipe);
};

export const deleteRecipe = (req: Request, res: Response) => {
  recipes = recipes.filter((r) => r.id !== Number(req.params.id));
  res.status(204).send();
};