import express from "express";
import router from "./routes/auth.route.js"
import dbConnecter from "../src/lib/db.conncet.js";
import cookieParser from "cookie-parser";
import router2 from './routes/message.route.js'
import cors from 'cors'
import dotenv from 'dotenv'
import{app,server} from './lib/socket.js'


//express
 dotenv.config();
 // Cross-Origin Resource Sharing
 app.use(cors({
    origin:`${process.env.APP_API}`,
    credentials :true,
 }))
 //for json response
 app.use(express.json({ limit: '10mb' }))
 // for cookies 
 app.use(cookieParser())
 //user curd operation route
 app.use('/api/auth',router)
 //message curd operation route
 app.use('/api/message',router2)
 server.listen(process.env.PORT,()=>{
console.log(`the server is working on the port number ${process.env.PORT}`)
dbConnecter();
 });