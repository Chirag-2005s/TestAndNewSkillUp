const {User} = require('../Models/user.models.js');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const GetUserData = async(req,res)=>{
    try{

        const user = await User.find();

        res.status(200).json({message:`User Register Data fetch successfully.`,data:user});
    }
    catch(err){
        res.status(500).json({message:`Get Register Data Error: ${err.message}`});
    }
}




const RegisterUser = async(req,res)=>{
    try{

        const {Name, Email, Password} = req.body;
        const HashPassword = await bcrypt.hash(Password,10);

        const user = await User({Name, Email, Password:HashPassword})
        await user.save();

        res.status(200).json({message:`User Register Successfully..!`});
    }
    catch(err){
        res.status(500).json({message:`User Register Error: ${err.message}`});
    }
};



const LoginUser = async(req,res)=>{
    try{
        const {Email, Password} = req.body;

        const user = await User.findOne({Email});
        const PasswordCompare = await bcrypt.compare(Password,user.Password);

        if(!user){
            res.status(400).json({message:`User email not exist.`});
        }
        if(!PasswordCompare){
            res.status(400).json({message:`Not match this Password`});
        }

        const token = jwt.sign({Email:user.Email},process.env.JWT_SECRET,{expiresIn:"1h"});

        res.status(200).json({message:`User Login Successfully..!`,Data:user,token});
    }
    catch(err){
        res.status(500).json({message:`User Login Error ${err.message}`});
    }
}


module.exports = {RegisterUser,GetUserData,LoginUser};