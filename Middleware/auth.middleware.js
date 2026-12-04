const jwt = require("jsonwebtoken");


const AuthMiddleware = async(req,res,next)=>{
    try{

        const bearerToken = req.headers['authorization'];

        if(typeof bearerToken != 'undefined'){

            const Token = bearerToken.split(" ")[1];
            const VerifyToken = jwt.verify(Token, process.env.JWT_SECRET);

            req.Token = VerifyToken;

            console.log(bearerToken);
            next();
        }
        else{
             res.status(400).json({message:`No Provide Token`});
        }
    }
    catch(err){
        return res.status(500).json({message:`Invaild token Or Expire token`});
    }
}

module.exports = {AuthMiddleware};