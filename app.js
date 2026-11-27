import express from "express"
import path from "path";
import router from "./routes/routes.js";
import connectDB from "./config/db.js";
const app = express();

connectDB()

const PORT  = "3000";
app.listen(PORT, ()=>{
   console.log(`Server running on http://localhost:${PORT}`);
});

app.set("view engine", "ejs")
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(import.meta.dirname, "public")))
app.use("/", router)