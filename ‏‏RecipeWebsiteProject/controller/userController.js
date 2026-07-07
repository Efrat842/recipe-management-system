import recipeModel from "../model/recipeModel.js"
import userModel from "../model/userModel.js"

const userController = {
    //קבלת כל המשתמשים 
    getAll: (req, res) => {
        try {
            userModel.find()
                .then((dataUser) => {
                    res.status(200).json(dataUser)
                })
                .catch((err) => {
                    res.status(500).json(err.message)
                })
        }
        catch (error) {
            res.status(404).json(err.message)
        }
    },
    //הוספת משתמש חדש
    add: (req, res) => {
        try {
            userModel.findOne({ PassUser: req.body.PassUser })
                .then(existingUser => {
                    if (existingUser) {
                        return res.status(404).json("הסיסמה הזו כבר קיימת למשתמש אחר. אנא בחרי סיסמה שונה.");
                    }
                    const user = new userModel(req.body);
                    user.save()
                        .then(val => {
                            res.status(200).json(user);
                        })
                        .catch(err => {
                            res.status(404).json(err.message);
                        });
                })
                .catch(err => {
                    res.status(500).json(err.message);
                });

        } catch (error) {
            res.status(500).json(error.message);
        }
    },

    //שליפת משתמש לפי שם מסיסמה
    getByNameAndPass: (req, res) => {
        const { NameUser, PassUser } = req.params
        userModel.findOne({ NameUser, PassUser })
            .then(user => {
                if (!user) {
                    res.status(404).json("didnt find");
                } else {
                    res.status(200).json(user);
                }
            })
            .catch(error => {
                res.status(500).json(error);
            });
    },
    //הוספת מתכון
    AddRecipes: (req, res) => {
        const userCode = req.params.userCode;//url - מה שנכתב ב 
        const recipeData = req.body;//Body - מה שנכתב ב 
        try {
            const user = userModel.findById(userCode);
            if (!user) {
                return res.status(404).json("User not found");
            }
            const newRecipe = new recipeModel(recipeData)
            newRecipe.save()
                .then(data => {
                    res.status(200).json("The recipe was saved successfully.");
                })
                .catch
            res.status(404).json("The recipe was not saved successfully.");
        }
        catch (err) {
            console.error(err);
            res.status(500).json("Internal Server Error");
        }
    },
    //עדכון מתכון 
    updateRecipes: (req, res) => {
        const userCode = req.params.userCode;//url - מה שנכתב ב 
        const updatedRecipeData = req.body;//Body - מה שנכתב ב 
        try {
            const user = userModel.findById(userCode);
            if (!user) {
                return res.status(404).json("User not found");
            }
            recipeModel.findOneAndUpdate(
                { _id: updatedRecipeData._id, userCode: userCode }, // תנאי החיפוש
                updatedRecipeData,                                 // מה לעדכן
                { new: true }                                      // להחזיר את המתכון המעודכן
            )
                .then(data => {
                    res.status(200).json("The recipe was saved successfully.");
                })
                .catch(err => {
                    res.status(404).json("The recipe was not saved successfully.")
                })
        }
        catch (err) {
            console.error(err);
            res.status(500).json("Internal Server Error");
        }
    },
    //שליפת כל שמות המתכונים של המשתמש
    AllNameRecipe: (req, res) => {
        const userCode = req.params.userCode;//url - מה שנכתב ב 
        try {
            const user = userModel.findById(userCode);
            if (!user) {
                return res.status(404).json("User not found");
            }
            recipeModel.find(
                { userCode: userCode },   // תנאי: רק מתכונים של המשתמש
                "RecipeName"              // רק את השם של המתכון
            )
                .then(data => {
                    res.status(200).json(data);
                })
                .catch(err => {
                    res.status(404).json("The recipe was not saved successfully.")
                })
        }
        catch (err) {
            console.error(err);
            res.status(500).json("Internal Server Error");
        }
    },
    // הוספת מתכון אהוב
    AddFavoriteRecipe: async (req, res) => {
        const { _id, recipeId } = req.params;

        try {
            // חיפוש לפי PassUser - לא מתאים ל-findById אלא ל-findOne
            const user = await userModel.findOne({ PassUser: _id });

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            // בדיקה שהשדה קיים
            if (!user.FavoriteRecipes) {
                user.FavoriteRecipes = [];
            }

            // אם לא קיים ברשימה, הוסף
            if (!user.FavoriteRecipes.includes(recipeId)) {
                user.FavoriteRecipes.push(recipeId);
                await user.save();
                return res.status(200).json(true);
            } else {
                return res.status(200).json(false); // כבר קיים
            }
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Internal Server Error" });
        }
    },
    //שליפת כל הקודים של המתכונים האהובים
    GetFavoriteRecipeIds: async (req, res) => {
        const { _id } = req.params;

        try {
            // שליפת המשתמש לפי PassUser
            const user = await userModel.findOne({ PassUser: _id });

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            // בדיקה אם הרשימה קיימת
            const favoriteIds = user.FavoriteRecipes || [];

            return res.status(200).json(favoriteIds);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Internal Server Error" });
        }
    },

    //מחיקת מתכון אהוב
    RemoveFavoriteRecipe: async (req, res) => {
        const { _id, recipeId } = req.params;

        try {
            const user = await userModel.findOne({ PassUser: _id });
            if (!user) return res.status(404).json({ message: "User not found" });

            user.FavoriteRecipes = (user.FavoriteRecipes || []).filter(id => id !== recipeId);
            await user.save();

            return res.status(200).json(true); // תמיד מחזיר הצלחה
        }
        catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Internal Server Error" });
        }
    },

    //עדכון מתכון אהוב
    UpdateFavoriteRecipe: (req, res) => {
        const { _id, oldRecipeId, newRecipeId } = req.params;

        try {
            const user = userModel.findById(_id);
            if (!user) {
                res.status(404).json({ message: "User not found" });
            }
            const index = user.FavorireRecipes.indexOf(oldRecipeId);
            if (index === -1) {
                res.status(404).json({ message: "Old recipe not found in favorites" });
            }
            user.FavorireRecipes[index] = newRecipeId;
            user.save();
            res.status(200).json({
                message: "Favorite recipe updated successfully",
                favorites: user.FavorireRecipes,
            });
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ message: "Internal server error" });
        }
    },
    //שליפת כל שמות המתכונים האהובים של המשתמש
    NameFavoriteRecipe: async (req, res) => {
        try {
            const { _id } = req.params;
            const user = await userModel.findById(_id); // שלב 1

            if (!user) {
                return res.status(404).json("User not found");
            }

            const allRecipes = await recipeModel.find(); // שלב 2
            const favoriteIds = user.FavorireRecipes || []; // הגנה אם אין לו בכלל

            // שלב 3
            const favoriteRecipeNames = allRecipes
                .filter(recipe => favoriteIds.includes(recipe._id.toString()))
                .map(recipe => recipe.RecipeName);

            res.status(200).json(favoriteRecipeNames); // שלב 4 - החזרה ללקוח
        } catch (err) {
            console.error(err);
            res.status(500).json("I couldn't pull out I failed");
        }
    },
    
}
export default userController;
