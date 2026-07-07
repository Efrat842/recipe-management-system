// import multer from 'multer';//ספריה להעלאת קבצים
// import path from 'path';//;ספריה לעבודה עם נתיבים של קבצים//
// import fs from 'fs';//ספריה שמטפלת בקריאה וכתיבה לקבצים
// import { fileURLToPath } from 'url';// תקיה שממירה כתובת URL  לנתיב רגיל 

// const __filename = fileURLToPath(import.meta.url);//נתיב מלא לקובץ הנוכחי
// const __dirname = path.dirname(__filename);//תקיה של הקובץ

// const uploadDir = path.join(__dirname, 'public');//מגדירים תקיה שבה ישמרו הקבצים, אם היא לא קיימת – (PUBLIC יוצרים אותה (כאן זה ב-
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir);
// }

// const storage = multer.diskStorage({ //איך הקבצים ישמרו
//   destination: (req, file, cb) => { //מיקום 
//     cb(null, uploadDir); //איפה שהגדרנו למעלה 
//   },
//   filename: (req, file, cb) => { // שם הקובץ – הוספתי מזהה יחודי – זמן – כדי למנוע כפילויות
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     cb(null, uniqueSuffix + '-' + file.originalname); 
//   }
// });

// export const fileFilter = (req, file, cb) => { // פונקציית סינון – להעלאת רק קבצים 
//   if (file.originalname.match(/\.(png|jpg|jpeg|gif)$/i)) { //  כדי לאפשר גם אותיות גדולותI ה-
//     cb(null, true); // אם הקובץ מתאים
//   } else {
//     cb(new Error('Invalid file type')); // אם לא - ידחה
//   }
// };

// const upload = multer({ storage, fileFilter }); // מייצאים כברירת מחדל 
// export default upload;
