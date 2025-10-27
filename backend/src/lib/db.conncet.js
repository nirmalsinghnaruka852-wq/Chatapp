import mongoose from 'mongoose';




const dbConnecter = async () => {
  try {
    await mongoose.connect(`${process.env.URL_DATABASE}`);
    console.log("MongoDB connected successfully!");
  } catch (error) {
   return  console.log("MongoDB connection error:", error.message);
  }
};

export default dbConnecter;

