import {create } from 'zustand'
import { axiosInstance } from '../lib/axios.js'
import toast from 'react-hot-toast';
import {io} from 'socket.io-client'




const useAuthStore =create((set,get)=>({
    //this contain the user data
   currentUser: null,
   // this show the have been signin 
   isSignUp: false,
   //this for logingIn
   isLogingIn:false,
   updateProfile:false,
    // for the get onlineuser deatile
   onlineUsers:[],
   
  //socket
  socket:null,





   // for signuppage and login page

   isCheckingAuth : true,
   // a function that verify the user 
    authChecker : async ()=>{
        try {
            const response= await axiosInstance.get("/auth/check")
            set({ currentUser:response.data.user});
           
            const{connectSocket}= get()
            connectSocket()
   
            
        } catch (error) {
            console.log("the error is oucur in the checker ");
            console.log(error.message);
            const message = error.response?.data?.message || "Failed to verify user";
            toast.error(message)
          
            set({  currentUser:null});

            
        }
        finally{
            set({  isCheckingAuth:false})
        }
    },
    // for the signup route
    SigingUP : async (data)=>{
        try {
            set({isSignUp: true,});
            const response=  await axiosInstance.post('/auth/signup',data)
            toast.success(" Account created sucessfully");
            set({currentUser: response.data.user});
            const{connectSocket}= get()
            connectSocket()

            
        } catch (error) {
            // toast.error(error.response.data.message);
            const message = error.response?.data?.message || "Sign up failed";

            toast.error(message)
            console.log(error.message)
            set({isSigngUp: false});
            
        }
        finally{
            set({isSigngUp: false});

        }

    },
     // for the logout
    logoutHandler: async()=>{
    try{

        const response = await axiosInstance.get('/auth/logout');
        toast.success(" Account logout sucessfully");
        set({currentUser: null});
        set({ isLogingIn:false})
        get().disconnectSocket()


    }catch(error)
    {
        const message = error.response?.data?.message || "Lougout failed";

        toast.error(message)
        console.log(error.message)
        

    }


   },
   //for the login 
   loginHandler: async(data)=>
    {
     try{
         set({isLogingIn :true});
        const response = await axiosInstance.post('/auth/login',data);
        set({currentUser: response.data.user});
        toast.success("successfully login ");
     }catch(error){
        const message = error.response?.data?.message || "login failed";

        toast.error(message)
        console.log(error.message)
        set({isLogingIn :false});
        const{connectSocket}= get()
        connectSocket();


     }
    }
    //for the update the profile
    ,updateProfileHandler: async(data)=>{
        try{
            const response= await axiosInstance.put('/auth/profile-update',data);
            set({
                updateProfile: true,
                currentUser: response.data.user
            });
              toast.success(response.data.message);
        }catch(error){
      const message = error.response?.data?.message || "update failed "
      toast.error(message);
      console.log(error);
      }finally{
        set({
            updateProfile:false
         })}},



connectSocket: () => {
  const { currentUser } = get();

  // Don't reconnect if already connected
  if (!currentUser || get().socket?.connected) {
    return;
  }

  const socket = io(import.meta.env.VITE_BASE_URL, {
    withCredentials: true,
     transports: ["websocket"],
    query: {
      userId: currentUser._id,
    },// optional: force WS instead of polling
  });

  // Store socket instance
  set({ socket });

  // Listen for connection
  socket.on("connect", () => {
    console.log(`Socket connected: ${socket.id}`);

  });

  socket.on('getOnlineUser',(userId)=>{
    set({ 
        onlineUsers: userId
    })
  })
     


      // Optional: handle disconnection
  socket.on("disconnect", () => {
    console.log("Socket disconnected");
  });
},






 }));

 export default useAuthStore;