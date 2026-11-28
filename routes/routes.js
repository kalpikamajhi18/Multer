import { Router } from "express";
import model from "../models/user.js";
import multer from "multer"
import crypto from "crypto"
import path from "path"
import bcrypt from "bcrypt"

const router = Router();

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

router.get("/", (req,res)=>{
    res.render("register")
})
router.post("/", async(req, res)=>{
     const {name, email, phone, password} = req.body;
      const salt = await bcrypt.genSalt(10);
      const hash = await  bcrypt.hash(password, salt);
     const usersignup = await model.create({
        name, email, phone, password: hash
     })

     console.log(usersignup);
     const user = await model.findOne({email})
    //  const profilePhoto = user.profilePhoto;
    //  res.render("dashboard", {name, email, phone, password, profilePhoto})
    res.redirect("/dashboard/" + email)
    
    
})
router.get("/dashboard/:email",  async(req, res)=>{
    const email = req.params.email;
    const user = await model.findOne({email: email});
     if (!user) {
        return res.status(404).send("User not found");
    }


    res.render("dashboard", {user});
})
router.post("/upload-photo/:email", upload.single("profilePhoto"), async(req, res)=>{
  
    const email = req.params.email
    const photo = req.file
    console.log(photo)
     if (!photo) {
            return res.status(400).send("Please select a photo");
        }
    const user = await model.findOneAndUpdate({email}, {
       profilePhoto: photo.filename
    })
    console.log(user)

    res.redirect("/dashboard/" + email)
    

})
router.get("/delete/:email", async(req, res)=>{
       const email = req.params.email;
        const user = await model.findOneAndUpdate({email}, {
       profilePhoto: ""
    })

    res.redirect("/dashboard/" + email)
   
   
})
router.get("/logout", (req, res)=>{
    res.redirect("/");
})

router.get("/login", (req, res)=>{
    res.render("login");
})
router.post("/login", async(req, res)=>{
    const {email, password} = req.body;
     const user = await model.findOne({email: email});
     if (!user) {
        return res.status(404).send("User not found please register first");
    }
     const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.send("Galat password!");
    }
    res.redirect("/dashboard/" + email)

})

export default router