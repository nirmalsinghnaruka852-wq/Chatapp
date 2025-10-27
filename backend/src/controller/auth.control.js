import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import{ destroytoken, genratethetoken} from "../lib/utils.js";
import cloudinary from "../lib/cloudinery.confic.js";


//ALl routes for authentication
 
export const signIn = async (req,res)=>{

  try{
    
    const {email, password}= req.body;
    const user = await User.findOne({email});
    if(!user){
      return res.status(404).json({message :"User not found. Please sign up first",});
    }
     const accpect= await bcrypt.compare(password,user.password);
     if(!accpect){
      return res.status(401).json({message : "Invalid credentials"});
      
     }
     genratethetoken(user._id,res);
      const sendUser = user.toObject();
      delete sendUser.password;


      return res.status(201).json({
        user:sendUser,
        message :"successfully login "
    });

  }
  catch(error){


    console.log("An error occured in the Login handler");

    console.log(error.message);
    return res.status(500).json({
       message: " Internel Server is down ",
      error: error.message ||"Unknown Error" });

  }
  
 
};
export const signUp = async (req,res)=>{
    try{

        const { fullname,email,password }= req.body;
        const userName = await User.findOne({fullname});
        if(userName){
          return res.status(400).json({message : " The user already exits with this name"});
        }
        
        const user= await User.findOne({email});
        if(user){
            return  res.status(400).json({message : " The user already exits with this email"});
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashpassword = await bcrypt.hash(password,salt);
      const newUser= new User({
        email,
        fullname,
        password:hashpassword,
      });
      if(!newUser){
        return res.status(400).json({
          message: 'Signup falied'
        })

      }else{
        await newUser.save()
        genratethetoken(newUser._id,res);
       const sendUser= await newUser.save();
       const sendeduser = sendUser.toObject();
       delete sendeduser.password;
       return  res.status(201).json({
      user: sendeduser,
      message:"User registered successfully"
 
    });
        
      }
      
    }
    catch(error){
      
      res.clearCookie("token");
      console.log("An error occured in the signup controller");
      console.log(error.message);
      return res.status(500).json({
         message: " Internel Server is down ",
        error: error.message ||"Unknown Error" });
    }
    
};
export const logout = async (req,res)=>{
   try {
    destroytoken(res);
    return res.status(200).json({message :"the user sueccsefully logout"});
    
   } catch (error) {
     console.log("An error occured in the logout handler");
     console.log(error);
     return res.status(500).json({
      message:"Internal Server is down ",
      error :error.message || "Unknown Error "   
     });
   
    
   }

    
};
export const profileUpdater= async (req,res)=>{
 try{
  const {profilePic }= req.body ;
   const userid= req.user._id;
   if(!profilePic){
    res.status(400).json({message : " required  the image "})
   };
   const uploder = await cloudinary.uploader.upload(profilePic);
   const user = await User.findByIdAndUpdate(userid,{profilePic:uploder.secure_url},{ new :true});
    return  res.status(201).json({
      message :"Profile updated successfully",
            user,
    });


 }catch(error){
  console.log("An error occured in the profileUpdater controller ");
  console.log(error);
  return res.status(500).json({
     message: "Internal server is down " ,
     error : error.message || "Unknown Error "
    });

 }

}
export const checker =(req,res)=>{
  try {
    return res.status(200).json({user:req.user})
    
  } catch (error) {
   console.log("An error occured in the checker handler ");
   console.log(error );
   return res.status(500).json({
    message:"Internal Server is down ",
    error :error.message

   });

  }

}