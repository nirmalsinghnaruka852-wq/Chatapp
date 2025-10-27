import React,{ useEffect, useState } from "react";
import useChatStore from "../store/chat.store.js";
import SidebarSkeleton from "./Skeleton/SidebarSkeleton.jsx";
import useStore from '../store/store.js';
import {Users} from 'lucide-react'
import defaultProfile from '../assets/porfile.png';


const Sidebar =() =>{


  // the state import form api statemangemt api
  const { user, selectedUser,  isUserLoading , getUser, setSelectedUser}= useChatStore();
  const { onlineUsers} = useStore();
  const[showOnlineOnly,setShowOnlineOnly] =useState()
  const onlineUsersa = onlineUsers || []
   
// it will take the all user from the data base after the insilaize this component
   useEffect(()=>{
   getUser()
  },[getUser]);


  const filteredUsers = showOnlineOnly
  ? user.filter((user) => onlineUsers.includes(user._id))
  : user;



  if(isUserLoading){return <SidebarSkeleton/>}

    return <>
     <aside className="h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
    <div className="border-b border-base-300 w-full p-5">
      <div className="flex items-center gap-2">
        <Users className="size-6" />
        <span className="font-medium hidden lg:block">Contacts</span>
      </div>
      {/* TODO: Online filter toggle */}
      <div className="mt-3 hidden lg:flex items-center gap-2">
        <label className="cursor-pointer flex items-center gap-2">
          <input
            type="checkbox"
            checked={showOnlineOnly}
            onChange={(e) => setShowOnlineOnly(e.target.checked)}
            className="checkbox checkbox-sm"
          />
          <span className="text-sm">Show online only</span>
        </label>
        <span className="text-xs text-zinc-500">({} online)</span>
      </div>
    </div>

    <div className="overflow-y-auto w-full py-3">
      {filteredUsers.map((users) => (
        <button
          key={users._id}
          onClick={() => setSelectedUser(users)}
          className={`
            w-full p-3 flex items-center gap-3
            hover:bg-base-300 transition-colors
            ${selectedUser?._id === users._id ? "bg-base-300 ring-1 ring-base-300" : ""}
          `}
        >
          <div className="relative mx-auto lg:mx-0">
            <img
              src={users.profilePic || defaultProfile}
              alt={users.name}
              className="size-12 object-cover rounded-full"
            />
            {onlineUsersa.includes(users._id) && (
              <span
                className="absolute bottom-0 right-0 size-3 bg-green-500 
                rounded-full ring-2 ring-zinc-900"
              />
            )}
          </div>

          {/* User info - only visible on larger screens */}
          <div className="hidden lg:block text-left min-w-0">
            <div className="font-medium truncate">{users.fullName}</div>
            <div className="text-sm text-zinc-400">
              {onlineUsersa.includes(users._id) ? "Online" : "Offline"}
            </div>
          </div>
        </button>
      ))}

      {filteredUsers.length === 0 && (
        <div className="text-center text-zinc-500 py-4">No online users</div>
      )}
    </div>
  </aside>
  
</>
}
export default Sidebar;