// const mongoose = require("mongoose");
import mongoose from "mongoose";
const ProductSchema = mongoose.Schema({
    ProductName:{
        type: String,
        required: true,
        unique:true,
    },
    ProductQty:{
        type:Number,
        required : true
    },
    Price:{
        type:Number,
        required:true,
    },
    Category:{
        type:String,
        required:true,
        maxLength:20
    },
    Stock:{
        type:Number,
        required:true,
    },
    Status:{
        type:String,
        required:true,
        enum:["Available", "Unavailable"],
        default:"Available",
    }
},{timestamps:true});

export const ProductData = mongoose.model("Product", ProductSchema);