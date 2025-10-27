import HomePage from './Page/HomePage.jsx';
import SignUpPage from './Page/SignUpPage.jsx';
import LoginPage from './Page/LoginPage.jsx';
import SettingPage from './Page/SettingPage.jsx';
import ProfilePage from './Page/ProfilePage.jsx';
import Navbar from './component/Navbar.jsx';
import { useEffect } from 'react';
import useAuthStore  from './store/store.js';
import { Loader2} from 'lucide-react'
import { Route,Routes,Navigate } from 'react-router-dom';
  import {Toaster} from 'react-hot-toast'



const  App=()=>{
  const { currentUser ,authChecker,isCheckingAuth,}=useAuthStore();
  useEffect(()=>{
   
    authChecker();
   

    }
  ,[authChecker]);

 
  if(isCheckingAuth && !currentUser){
     return (
      <div className='flex items-center justify-center h-screen'>

        <Loader2 className='size-10 animate-spin'/>
      </div>)
     }
  return<>
  <Navbar/>
  <Routes>
     
  <Route path="/" element={currentUser ? <HomePage />: <Navigate to="/login" />} /> 
  <Route path="/Signup" element={currentUser?<Navigate to="/" />:<SignUpPage />} /> 
  <Route path="/login" element={currentUser? <Navigate to="/" />:<LoginPage />} /> 
  <Route path="/Setting" element={currentUser ?<SettingPage/> : <Navigate to="/" />} /> 
  <Route path="/profile" element={currentUser?<ProfilePage/>:<Navigate to='/'/> } /> 
  <Route path="*" element={currentUser ? <HomePage/>:<Navigate to="/login"/>}/>
  
    </Routes>
    <Toaster
  position="top-center"
  reverseOrder={false}
/>
 
</>
}
   
export default App;
