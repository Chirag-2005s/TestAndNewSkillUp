const UserData = require('../APIs/User.api.json');

const User = (req, res)=>{
   try{

      // res.status(200).json({message:"Proper working this routes...!",data:UserData});
      const user = UserData.filter((usr)=>{
         return usr.gender === "Female"
      })
      
      res.json({user});

   }
   catch(err){
      res.status(404).json({message:`User Controller Error`,err});
   }
};



const User_All = (req, res)=>{
   try{
         res.json(UserData);
   }
   catch(err){
      console.log(`Error inside the User Data: ${err}`);
   }
}


module.exports = {User, User_All}