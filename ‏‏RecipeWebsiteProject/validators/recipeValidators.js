
const recipeValidators = {

    // levelValidators:(val) => {
    //     if(! (val.equals("Easy") || val.equals("Medium")  || val.equals("Hard") ))
    //          throw new Error("The level that you have established is correct.");
    // },
    
    levelValidators: (val) => {
        const allowedLevels = ["קל", "בינוני", "קשה"];
        return allowedLevels.includes(val);
    },


    TypeValidators: (val) => {
        const ArrType = ["חלבי", "בשרי", "פרווה"];
        if (!ArrType.includes(val))
            throw new Error("The Type that you have established is correct.");
    }
}
export default recipeValidators;

// validators/recipeValidators.js

// export const recipeValidators = {
//   levelValidators: (val) => {
//     const allowedLevels = ["Easy", "Medium", "Hard"];
//     if (!allowedLevels.includes(val)) {
//       // אם הערך לא נמצא במערך המותרים, זורקים שגיאה
//       throw new Error(`Level must be one of: ${allowedLevels.join(", ")}`);
//     }
//   },

//   typeValidators: (val) => {
//     const allowedTypes = ["Dairy", "Meat", "Fur"];
//     if (!allowedTypes.includes(val)) {
//       throw new Error(`Type must be one of: ${allowedTypes.join(", ")}`);
//     }
//   }
// }

// export default recipeValidators;
