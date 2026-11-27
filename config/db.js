import mongoose from "mongoose";

const connectDB = async()=>{
   try{
    const url = 'mongodb://127.0.0.1:27017/multer';
    const connect = await mongoose.connect(url);
     console.log("mongoDb is connected");
   }
   catch(err){
    console.error(err);
   }
}

export default connectDB