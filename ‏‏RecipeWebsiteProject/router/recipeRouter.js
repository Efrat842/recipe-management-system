import bodyParser from "body-parser";
import { Router } from "express";
import recipeController from "../controller/recipeController.js";

const recipeRouter = Router()
recipeRouter.use(bodyParser.json())
recipeRouter.get('/GetAll', recipeController.getAll)
recipeRouter.get('/GetRecipeByPass/:_id', recipeController.getRecipeByPass)
recipeRouter.post('/AddRecipe', recipeController.AddRecipes)
recipeRouter.put('/UpdateRecipe',recipeController.updatRecipe);
recipeRouter.delete('/deleteRecipe/:_id/:userCode',recipeController.deleteRecipe);
recipeRouter.delete('/delete-specific', recipeController.deleteSpecificRecipes);
recipeRouter.get('/getRecipesByUser/:userCode', recipeController.getRecipesByUser);


export default recipeRouter;