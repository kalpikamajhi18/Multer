import mongoose from "mongoose";

const userCreate = new mongoose.Schema({
     name: {
            type: String,
            required: [true, 'Please provide a name'],
            maxLength: [100, 'Name cannot be more then 100 character']
        },

        email: {
            type: String,
            trim: true,
            lowercase: true,
            required: true,
            unique: true
        },

        password: {
            type: String,
            trim: true,
            required: true,
            minLength: 8
        },

        phone: { 
               type: String,
               required: true,
               maxLength: [10, 'number cannot be more then 10 digit'],
               minLength:  [10, 'number cannot be less then 10 digit']
         },
         profilePhoto: {
                 type: String,
                 default: ""
         }

    },

    { timestamps: true }
)

const model = mongoose.model("user", userCreate)
export default model;