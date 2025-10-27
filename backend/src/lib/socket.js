import http from 'http'
import { Server } from 'socket.io'
import express from'express'

const app = express();
const server = http.createServer(app)


const io = new Server(server,{
  cors:{
    origin:[`http://localhost:5173`]
  }
}

) 



export function message(reciverId){
  return userSocketMap[reciverId]

}
const userSocketMap = {}; 
io.on("connection",(socket)=>{
    console.log("A user connected",socket.id)

 const userId = socket.handshake.query.userId;

  if (userId) {
    userSocketMap[userId] = socket.id;
  }

  io.emit("getOnlineUser", Object.keys(userSocketMap));


   




    socket.on("disconnect",()=>{
     delete userSocketMap[userId] 
     io.emit("getOnlineUser", Object.keys(userSocketMap));
        console.log("A user disconnected",socket.id)
    })
});


export {io,app,server}