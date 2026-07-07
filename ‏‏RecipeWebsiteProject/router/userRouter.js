import { Router } from "express";
import userController from "../controller/userController.js";
import bodyParser from "body-parser";
import AddUserMiddlewares from "../middlewares/AddUserMiddlewares.js";

const userRouter = Router()
userRouter.use(bodyParser.json())
userRouter.get('/GetAll',userController.getAll);
userRouter.post('/AddUser',AddUserMiddlewares.AddNewUser,userController.add);
userRouter.get('/GetUserByPassAndName/:NameUser/:PassUser',userController.getByNameAndPass);
userRouter.post('/AddRecipe/:userCode', userController.AddRecipes);
userRouter.put('/UpdateRecipe/:userCode',userController.updateRecipes);
userRouter.get('/NameRecipe/:userCode',userController.AllNameRecipe);
userRouter.post('/AddFavoriteRecipe/:_id/:recipeId',userController.AddFavoriteRecipe);
userRouter.delete('/RemoveFavoriteRecipe/:_id/:recipeId',userController.RemoveFavoriteRecipe);
userRouter.get("/GetFavoriteRecipeIds/:_id", userController.GetFavoriteRecipeIds);

userRouter.post('/UpdateFavoriteRecipe/:_id/:oldRecipeId/:newRecipeId',userController.UpdateFavoriteRecipe);
userRouter.get('/NameFavoriteRecipe/:_id', userController.NameFavoriteRecipe);


export default userRouter;