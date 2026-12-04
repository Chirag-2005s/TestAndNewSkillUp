const {RiskScore} = require('../Models/RiskScore.models.js');


const RiskMiddleware = async(req, res, next)=>{
    try{
            const {RiskNumber} = req.body;

            if(!RiskNumber){
                return res.status(400).json({
                    message:`This Risk Number Filed is required...!`,
                    success:false
                });
            }

            // const ExistData = await RiskScore.findOne({RiskNumber});

            // if(!ExistData){
            //   return  res.status(400).json({message:`Risk Data is not found..!`});
            // }

            next();
    }
    catch(err){
        res.status(500).json({
                message:`RiskScore Middleware Error: ${err.message}`
        });
    }
}


module.exports = {RiskMiddleware};