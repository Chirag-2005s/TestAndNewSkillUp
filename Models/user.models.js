// const mongoose = require("mongoose");
import mongoose from "mongoose"; 
const UserSchema = new mongoose.Schema({
    Name:{
        type:String,
        required:true,
    },
    Email:{
        type:String,
        required:true,
        unique:true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/  // Email Regex
    },
    Password:{
        type:String,
        reqiured:true,
        unique:true
    }
},{timestamps:true});

export const User = mongoose.model("User",UserSchema);