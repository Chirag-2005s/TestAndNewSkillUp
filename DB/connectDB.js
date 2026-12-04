const mongoose = require("mongoose");
// import mongoose from "mongoose";

const ConnectDataBase = async () =>{
    try{
        await mongoose.connect("mongodb://localhost:27017/TestBackend");
        console.log("Localhost DataBase MongoDB Connected successfully..");
    }
    catch(err){
        console.log(`Localhost Mongodb connect DataBase Error: `,err);
        process.exit(1);
    }
}

module.exports = ConnectDataBase