import mongoose from "mongoose";
import  recipeValidators  from "../validators/recipeValidators.js"
// import ingredient from "../interface/ingredientSchema.js";

const recipeModel = mongoose.Schema({
    // _id: {
    //     type: String,
    //     required: true
    // },
    RecipeName: {
        type: String,
        required: true
    },
    Img: {
        type: String,
        required: false
    },
    Level: {
        type: String,
        required: false,
        validate: {
            validator: (val) => recipeValidators.levelValidators(val)
        }
    },
    Time: {
        type: String,
        required: true
    },
    Type: {
        type: String,
        required: true,
        validate: {
            validator: (val) => recipeValidators.TypeValidators(val)
        }
    },
    userCode: {
        type: String,
        ref: 'usercollection'//רפרנס
    },
    componentArray: [
        {
            component: {
                type: String,
                required: true
            },
            amount: {
                type: String,
                required: true
            }
        }
    ]
})
export default mongoose.model('recipeController', recipeModel)