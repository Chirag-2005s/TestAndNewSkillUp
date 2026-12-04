import mongoose from "mongoose";
// const mongoose = require('mongoose');

const RiskScoreData = new mongoose.Schema({
    RiskNumber:{
        type:Number,
        // enum: ["No Risk", "Midum Risk", "High Risk"],
        required:true,
    },
    RiskLevel:{
        type:String,
        enum: ["No Risk", "Midum Risk", "High Risk"],
        default: 'No Risk'
        // required:true
    }
},{timestamps:true})

export const RiskScore = mongoose.model("RiskScore",RiskScoreData);