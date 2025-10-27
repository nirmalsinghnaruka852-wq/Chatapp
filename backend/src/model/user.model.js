import mongoose, { Types } from "mongoose";
const { Schema } = mongoose;
const UserSchema = new Schema({
   
   email:{
    type:String,
    required : true,
    unique: true
   },
   fullname:{
    type:String,
    required : true,
    unique: true

   },
   password:{
    type:String,
    required : true,
   },
   profilePic:{
    type:String,
    default:"",
   }

  },{
   timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
 });

  const User = mongoose.model('User',UserSchema);

  export default User;