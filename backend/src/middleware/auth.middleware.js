import jwt from "jsonwebtoken"
import User from "../model/user.model.js";
import {config} from 'dotenv'

config()

const authChecker = async (req,res,next)=>{
    try{

   const token = req.cookies.token; 
    if(!token){
      return res.status(401).json({message : "Unauthorized access"});
  
    }
      const verify=jwt.verify(token,process.env.JWT_SECRET_KEY);
      const user = await User.findById(verify.userId).select("-password");
      if(!user){
          return res.status(401).json({message : "Unauthorized access"});
      }
     

      req.user=user; 
      //MOVE TO THE  Controller that will take the resposne
       next();
  } 
  catch(error){

    //FOR THE SERVER 
    console.log("An error occurred in the authentication middleware");
    console.log(error);



   // FOR RESPONSE 
    res.status(500).json({
      message : " Internel Server is down ",
    error :error.message || "Unknown Error" });
    console.log(error.message);
  } 

}
export default authChecker;