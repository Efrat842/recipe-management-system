import fs from 'fs'

const AddUserMiddlewares = {
    AddNewUser: (req, res, next) => {
        const filePath = "C:\\Users\משתמש\\Documents\\ שנה ב תשפה\\node.js\\‏‏RecipeWebsiteProject\\NewUser.txt";

        const { NameUser, PassUser } = req.body;
        const now = new Date().toISOString();

        const logLine = `Username: ${NameUser}, Password: ${PassUser}, Date: ${now}\n`;

        fs.appendFile(filePath, logLine, (err) => {
            if (err) {
                console.error("Failed to write to file:", err);
            }
            next(); 
        });
    }
};

export default AddUserMiddlewares;
