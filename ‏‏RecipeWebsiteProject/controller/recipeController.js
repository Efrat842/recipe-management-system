import recipeModel from "../model/recipeModel.js"
import userModel from "../model/userModel.js"

const recipeController = {
    //שליפת כל המתכונים
    getAll: (req, res) => {
        try {
            recipeModel.find()
                .then(data => {
                    res.status(200).json(data)
                })
                .catch(err => {
                    res.status(404).json(err)
                })
        }
        catch {
            res.status(500).json("Could not find")
        }
    },
    // שליפה לפי קוד מתכון
    getRecipeByPass: (req, res) => {
        const id = req.params._id;
        try {
            recipeModel.findOne({ _id: id })
                .then(recipe => {
                    if (!recipe) {
                        return res.status(404).json("Recipe not found");
                    }
                    res.status(200).json(recipe);
                })
                .catch(err => {
                    res.status(500).json("Database error");
                });
        } catch (error) {
            res.status(500).json("Internal error");
        }
    },
    //הוספת מתכון
    AddRecipes: (req, res) => {
        const recipeData = req.body; //Body - מה שנכתב ב 
        try {
            const user = userModel.findOne({ PassUser: recipeData.userCode });
            if (!user) {
                res.status(404).json("User not found");
            }
            const newRecipe = new recipeModel(recipeData)
            newRecipe.save()
                .then(data => {
                    res.status(200).json("The recipe was saved successfully.");
                })
                .catch(err => {
                    console.error("Save error:", err);
                    res.status(404).json("The recipe was not saved successfully.");
                });

        }
        catch (err) {
            console.error(err);
            res.status(500).json("Internal Server Error");
        }
    },
    //עדכון מתכון
    updatRecipe: (req, res) => {
        const updatedRecipeData = req.body;
        try {
            recipeModel.findOneAndUpdate(
                { RecipeName: updatedRecipeData.RecipeName },// תחפש לפי שם המתכון
                updatedRecipeData,                          //תשנה לפי מה שנכנס הגוף (בפוסטמנט)
                { new: true }                               // true תחזיר 
            )
                .then(data => {
                    res.status(200).json(true);
                })
                .catch(err => {
                    res.status(404).json("Could not add");
                });
        }
        catch (error) {
            res.status(500).json("Internal error");
        }

    },
    //מחיקת מתכון לפי קוד מתכון וקוד משתמש
    // deleteRecipe: (req, res) => {
    //     try {
    //         const { _id, userCode } = req.params;
    //         const recipe = recipeModel.findById(_id);
    //         if (!recipe)
    //             return res.status(404).json({ message: "Recipe not found" });
    //         const user = userModel.findOne({ PassUser: userCode });
    //         if (!user)
    //             return res.status(404).json({ message: "User not found" });
    //         const isManager = user.IsManasser === true;
    //         const isOwner = recipe.userCode === user.PassUser;
    //         if (!isManager && !isOwner)
    //             return res.status(404).json({ message: "Not authorized" });
    //         const deleted = recipeModel.findByIdAndDelete(_id);
    //         return res.status(200).json(true);
    //     }
    //     catch (err) {
    //         return res.status(500).json({ message: err.message });
    //     }
    // },
    // מחיקת מתכון לפי קוד מתכון וקוד משתמש
    deleteRecipe: async (req, res) => {
        try {
            const { _id, userCode } = req.params;
            console.log("התקבלה בקשת מחיקה ל:", req.params);
            const recipe = await recipeModel.findById(_id);
            if (!recipe)
                return res.status(404).json({ message: "Recipe not found" });

            const user = await userModel.findOne({ PassUser: userCode });
            if (!user)
                return res.status(404).json({ message: "User not found" });

            const isManager = user.IsManasser === true;
            const isOwner = recipe.userCode === user.PassUser;

            if (!isManager && !isOwner)
                return res.status(403).json({ message: "Not authorized" });

            await recipeModel.findByIdAndDelete(_id);

            return res.status(200).json(true);
        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    },
    //שליפת המתכונים לפי סוג המשתמש
    getRecipesByUser: async (req, res) => {
        try {
            const { userCode } = req.params;
            const user = await userModel.findOne({ PassUser: userCode });

            if (!user)
                return res.status(404).json({ message: "User not found" });

            let recipes;
            if (user.IsManasser) {
                // אם המשתמש הוא מנהל – שלוף את כל המתכונים
                recipes = await recipeModel.find();
            } else {
                // אחרת – שלוף רק את המתכונים שלו
                recipes = await recipeModel.find({ userCode: user.PassUser });
            }

            return res.status(200).json(recipes);
        }
        catch (err) {
            return res.status(500).json({ message: err.message });
        }
    },


    //מחיקת רבים ידנית שלי
    deleteSpecificRecipes: async (req, res) => {
        try {
            const result = await recipeModel.deleteMany({
                _id: { $in: ["683e17d0d25ed213b2bfad30"] }
            });
            res.status(200).json({ message: 'Deleted', result });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}




export default recipeController;