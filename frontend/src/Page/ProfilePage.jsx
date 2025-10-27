import {useState} from "react"
import  useAuthStore  from '../store/store'
import { User } from "lucide-react";
import { Camera ,Mail } from "lucide-react";
import defaultProfile from '../assets/porfile.png';


function ProfilePage() {
  const {currentUser, updateProfile, updateProfileHandler}= useAuthStore();
  const [selectedImg, setSelectedImg]= useState(null);


  const profileHandler =(e)=>{
    const file = e.target.files[0];
    if(!file){
      return ;
    }
    // instance of the file class for perfome the task o n file
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async ()=>{
      // convert the imge into the base64Image 
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      // send to the server as a profilePic
      await updateProfileHandler({profilePic : base64Image});

    }

  }



  return <>
  <div className="h-screen pt-20">
      <div className="max-w-2xl mx-auto p-4 py-8">
        <div className="bg-base-300 rounded-xl p-6 space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold ">Profile</h1>
            <p className="mt-2">Your profile information</p>
          </div>

          {/* avatar upload section */}

          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img
                src={selectedImg || currentUser.profilePic || defaultProfile}
                alt="Profile"
                className="size-32 rounded-full object-cover border-4 "
              />
              <label
                htmlFor="avatar-upload"
                className={`
                  absolute bottom-0 right-0 
                  bg-base-content hover:scale-105
                  p-2 rounded-full cursor-pointer 
                  transition-all duration-200
                  ${updateProfile ? "animate-pulse pointer-events-none" : ""}
                `}
              >
                <Camera className="w-5 h-5 text-base-200" />
                <input
                  type="file"
                  id="avatar-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={profileHandler}
                  disabled={updateProfile}
                />
              </label>
            </div>
            <p className="text-sm text-zinc-400">
              {updateProfile ? "Uploading..." : "Click the camera icon to update your photo"}
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </div>
              <p className="px-4 py-2.5 bg-base-200 rounded-lg border">{currentUser?.fullname}</p>
            </div>

            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </div>
              <p className="px-4 py-2.5 bg-base-200 rounded-lg border">{currentUser?.email}</p>
            </div>
          </div>

          <div className="mt-6 bg-base-300 rounded-xl p-6">
            <h2 className="text-lg font-medium  mb-4">Account Information</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-zinc-700">
                <span>Member Since</span>
                <span>{currentUser.created_at?.split("T")[0]}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span>Account Status</span>
                <span className="text-green-500">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
  </>
}

export default ProfilePage
 