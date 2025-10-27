import User from '../model/user.model.js'
import Message from "../model/message.model.js"
import cloudiney from 'cloudinary'
import { io, message } from '../lib/socket.js';

export const userList = async  (req,res)=>{
    try {
    
        const loginUserId =req.user._id;
        const otherUsers = await User.find({_id:{$ne: loginUserId}}).select('-password') ;
       return  res.status(200).json({
        user:otherUsers,
        message: "successfully"
    });
        
    } catch (error) {
        console.log("An error occured in this userlist controller");
    console.log(error);
    return res.status(500).json({ message: "Internal Server is down ",
        error :error.message || "Unknown Error "
     });
        
    }
}
export const getMessage= async (req,res)=>{
    try {
        const {id}= req.params;
        const currentUser = req.user._id;
        const chat = await Message.find({
            $or:[
               { senderId:currentUser,reciverId:id},
               { senderId:id,reciverId:currentUser}
            ]
        });
       return res.status(200).json(chat);
        
    } catch (error) {
        console.log("An error occured in the getMessage controller ");
        console.log(error);
        return res.status(500).json({
             message: "Internel Server is down " ,
            error : error.message || "Unknown Error"});
    }
}

export const messageUpload =async (req,res)=>{
    try{
        const {id }= req.params;
        const reciverId= id;
        const currentUserId= req.user._id;
        const {text , image}= req.body;
        var imageUrl;
        if(image){
            const url =  await cloudiney.uploader.upload(image);
            console.log(url)
            imageUrl= url.secure_url
            var newMessage = new Message({
        senderId:currentUserId ,
         reciverId: reciverId,
            text,
            image:imageUrl
          
        });}
        else{
             var newMessage = new Message({
        senderId:currentUserId ,
         reciverId: reciverId,
            text,
          
        });

        }

        
       
        await newMessage.save();

        // implement the socket.io after the some time
        
     const reciverSocketId = message(reciverId);
     if(reciverSocketId){
     io.to(reciverSocketId).emit('newMessage',newMessage)
     }
     


        return res.status(200).json({
            Massages:newMessage,
            message:"successful"
        });



    }catch(error){
        console.log("An error occured in the messageUploder");
        console.log(error);
      return res.status(500).json({
        message:"Internel Server ",
        error : error.message || "Unknown Erorr"
      });

    }
}