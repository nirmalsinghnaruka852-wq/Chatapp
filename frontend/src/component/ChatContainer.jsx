
import React, { useEffect, useRef } from "react";
import useChatStore from "../store/chat.store.js";
import ChatHeader from "./ChatHeader.jsx";
import MessageInput from '../component/MessageInput.jsx';
import useAuthStore from "../store/store.js";
import formatMessageTime from "../lib/utils.js";
import MessageSkeleton from './Skeleton/MessageSkeleton.jsx'
import defaultProfile from '../assets/porfile.png';



const ChatContainer =()=>{
    const {currentUser}=useAuthStore();
    const messageEndRef =useRef(null)

 const {isMessageLoading, getMessage,selectedUser,message ,subscribeToMessage, unsubscribeToMessage}=useChatStore();
    useEffect(()=>{
       
        getMessage(selectedUser._id);

        subscribeToMessage()
        return ()=>unsubscribeToMessage()

    },[getMessage, selectedUser._id,subscribeToMessage ,unsubscribeToMessage]);
   useEffect(function(){

    if(messageEndRef.current && message){
       messageEndRef.current.scrollIntoView({
      behavior:'smooth'
    })
    }
   
   },[message])


    if( isMessageLoading){
        return<>
        <div className='flex flex-1 flex-col overflow-auto'>
        <ChatHeader/>
        <MessageSkeleton/>
        <MessageInput/> 
        </div>
        </>
    }   
    
     return <>
       <div className="flex-1 flex flex-col overflow-auto">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {message.map((messag) => (
          <div
            key={messag._id}
            className={`chat ${messag.senderId === currentUser._id ? "chat-end" : "chat-start"}`}
            ref={messageEndRef}
          >
            <div className=" chat-image avatar">
              <div className="size-10 rounded-full border">
                <img
                  src={
                    messag.senderId === currentUser._id
                      ? currentUser.profilePic || defaultProfile
                      : selectedUser.profilePic || defaultProfile
                  }
                  alt="profile pic"
                />
              </div>
            </div>
            <div className="chat-header mb-1">
              <time className="text-xs opacity-50 ml-1">
                {formatMessageTime(messag.createdAt)}
              </time>
            </div>
            <div className="chat-bubble flex flex-col">
              {messag.image && (
                <img
                  src={messag.image}
                  alt="Attachment"
                  className="sm:max-w-[200px] rounded-md mb-2"
                />
              )}
              {messag.text && <p>{messag.text}</p>}
            </div>
          </div>
        ))}
      </div>

      <MessageInput />
    </div>

    </>
    }

export default ChatContainer;