import express from "express";
import userRouter from "./router/userRouter.js";
import mongoose from "mongoose";
import dotenv from 'dotenv';
import recipeRouter from "./router/recipeRouter.js";
import cors from 'cors';
const app = express()
app.use(cors({
  origin: 'http://localhost:4200'
}));
app.use(express.static('public'));

app.use("/User", userRouter)
app.use("/Recipe", recipeRouter)


dotenv.config();
mongoose.connect('mongodb://0.0.0.0:27017/RecipesProject')
    .then(x => {
        console.log("connect mongo");
    })
    .catch(err => {
        console.log("err");
    })

app.listen(process.env.PORT, () => {
    console.log("run");

})
// app.post('/upload', upload.single('file'), (req, res) => {
//     if (!req.file) {
//         return res.status(400).json({ message: 'לא נבחר קובץ' });
//     }
//     res.json({ message: 'הקובץ הועלה בהצלחה', fileName: req.file.filename });
// });


