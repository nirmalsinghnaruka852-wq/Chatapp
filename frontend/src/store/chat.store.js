import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from 'react-hot-toast';
import useAuthStore from "./store";


const useChatStore =create((set,get)=>({
    // for the message that containe the all message 
    message:[],
    // for the user that containe all user that exists
    user:[],
    // a particuler user that message u want to show 
    selectedUser:null,
    // for showing the state like message is feteching 
    isMessageLoading:false,
    // for showing the state like user is feteching 
    isUserLoading :false,
    // fetch the all user
    getUser: async()=>{
        set({
            isUserLoading : true
        })
        try{
            const response = await axiosInstance.get('message/user');
            set({
                user:response.data.user
            })

        }catch(error){
         console.log("the error is oucur in the checker ");
                    console.log(error.message);
                    const message = error.response?.data?.message || "Failed to access user ";
                    toast.error(message)
                  

        }finally{
            set({
                isUserLoading :false
            })
        }
    },

    // fetech the message from the particuler user
    getMessage:async(userId)=>{
        set({
            isMessageLoading:true
        });
        try{
        const response = await axiosInstance.get(`message/${userId}`)
        set({
            message: response.data
        });
       


        }catch(error){
            console.log("the error is oucur in the checker ");
            console.log(error.message);
            const message = error.response?.data?.message || "Failed to access message";
            toast.error(message)



        }finally{
            set({
                isMessageLoading:false
            });


        }
    },
    // set the user as a selected user
    setSelectedUser :(seluser)=>{
        set({
            selectedUser:seluser

        }) ;
       },
    // for sending the message 
    sendMessage: async(Message)=>{

     try{
        const {selectedUser,message}= get();
        const response= await axiosInstance.post(`message/send/${selectedUser._id}`,Message);
        
        set({
            message: [...message,response.data.Massages]
        })

        console.log(message)
       


     }catch(error){
        console.log("the error is oucur in the checker ");
        console.log(error.message);
        const message = error.response?.data?.message || "Failed to send  message";
        toast.error(message)

     }
    },
    subscribeToMessage:()=>{
        const {selectedUser} = get();
        

        if(!selectedUser){
            return ;
         }
   const socket = useAuthStore.getState().socket;
   socket.on('newMessage',(mess)=>{
    if(mess.senderId !== selectedUser._id){
        return;
    }

   set({
    message:[...get().message, mess]
   })


   })




    },
    unsubscribeToMessage:()=>{
        const socket = useAuthStore.getState().socket;
        socket.off('newMessage')

    }





}));



export default useChatStore;

