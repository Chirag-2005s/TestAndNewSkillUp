const {User} = require("../Models/user.models.js");

const RegisterMiddleware = async(req,res,next)=>{
    try{
        const {Name, Email, Password} = req.body;

        if(!Name){
           return res.status(400).json({message:`Name is required..!`,sucess:false});
        }
        if(!Email){
           return res.status(400).json({message:`Email is required..!`});
        }
        if(!Password){
          return  res.status(400).json({message:`Password is required..!`});
        }

        const ExistUser = await User.findOne({Name, Email});

        if(ExistUser){
          return  res.status(400).json({message:`User already registered..!`});
        }

        next();
    }
    catch(err){
        res.status(500).json({message:`User Register Meddleware Error: ${err.message}`});
    }
};


const loginMiidleware = async(req,res,next)=>{
    try{

        const {Email, Password} = req.body;

        
         if(!Email){
          return  res.status(400).json({message:` Email is required.`});
        }

        if(!Password){
           return res.status(400).json({message:` Password is required.`});
        }
        
        next();
    }
    catch(err){
        res.status(500).json({message:`Login User Error: ${err.message}`});
    }
}

module.exports = {RegisterMiddleware,loginMiidleware};