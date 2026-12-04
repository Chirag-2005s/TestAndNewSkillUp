const {RiskScore} = require('../Models/RiskScore.models.js');


const GetRiskScore = async(req,res)=>{
    try{

        const Risk = await RiskScore.find();

        if(!Risk){
            return res.status(200).json({message:`Not found Risk Data`,success:false});
        }

        res.status(200).json({message:`Risk Score Data Fetch Successfully`,data:Risk});
    }
    catch(err){
        res.status(500).json({
            message:`Fetch Risk Score Data Error: ${err.message}`
        });
    }
} 



const PostRiskScore = async(req,res)=>{
    try{
        const {RiskNumber} = req.body;


        if(RiskNumber<20){
            riskScore = "No Risk";
        }
        else if(RiskNumber <=50 || RiskNumber<=70){
            riskScore = "Midum Risk";
        }
        else if(RiskNumber>70){
            riskScore = "High Risk"
        }

        const risk = await RiskScore({RiskNumber, RiskLevel:riskScore});

        await risk.save();

        res.status(200).json({message:`Risk Score Store Successfully...!`,data:risk});
    }
    catch(err){
        res.status(500).json({message:`Risk Score Controller Sdie Error: ${err.message}`});
    }
};

module.exports = {PostRiskScore,GetRiskScore};