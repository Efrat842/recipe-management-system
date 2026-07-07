import mongoose from "mongoose";

const ingredientSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true 
    }
});

export default ingredientSchema;
