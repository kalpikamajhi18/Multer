import express from "express"
import path from "path";
import router from "./routes/routes.js";
import connectDB from "./config/db.js";
import multer from "multer"
import crypto from "crypto"
const app = express();

connectDB()

const storage = multer.diskStorage({
   destination: (req, file, cb)=>{
      cb(null, 'public/uploads/')
   },
   filename: (req, file, cb)=>{
      // const uniquename = Date.now() + path.extname(file.originalname)
       const uniquename = crypto.randomBytes(16).toString('hex') + path.extname(file.originalname)
      cb(null, uniquename);
   }
})
 const upload = multer({storage: storage});


const PORT  = "3000";
app.listen(PORT, ()=>{
   console.log(`Server running on http://localhost:${PORT}`);
});

app.set("view engine", "ejs")
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(import.meta.dirname, "public")))
app.use("/", router)