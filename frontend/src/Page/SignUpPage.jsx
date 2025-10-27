import  { useState } from 'react';
import { Eye, EyeOff, Loader2, Lock, MailCheck, MessageSquareCode,  User2Icon } from "lucide-react";
import  useAuthStore  from '../store/store.js';
import { Link } from 'react-router-dom';
import AuthImagePattern from '../component/AuthImagePattern';
import toast from 'react-hot-toast';


function SignUpPage() {
  //in this isSignUp is a variable that show the user have been login and likewise isSigingUP is a function the make request to the server
  const { isSignUp , SigingUP}= useAuthStore()
  const [showPassword, setShowPassword] = useState(false);
  const [inputData, setInputData] = useState({
    fullname: "",
    email: "",
    password: "",
  });
  // this after the submit 
  const hanndler = (e) => {
    e.preventDefault();
    const sucess = vaildater();
    if(sucess){
      console.log(inputData);
      SigingUP(inputData);
    }

  };

  const vaildater=()=>{
    // reguler expersion
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!inputData.fullname || !inputData.email || !inputData.password){
      toast.error("fill the form");
      return false;

    }
    if(!inputData.fullname.trim()){
      toast.error('enter the valid name');
      return false;
    }
    if(!emailRegex.test(inputData.email.trim())){
     toast.error('enter the valid email')
     return false;

    }
    const password2 = inputData.password.trim();

if (!password2) {
 toast.error("Password is required");
 return false;
}

// Checking the password lenght
if (password2.length < 8) {
toast.error("Password must be at least 8 characters long");
return false;
}

// the password is must start with capital letter 
if (!/^[A-Z]/.test(password2)) {
  toast.error("Password must start with a capital letter");
  return false;
}

// that contain the reguler expresion
if (!/[!@#$]/.test(password2)) {
 toast.error("Password must contain at least one special character (!@#$)");
 return false;
}
return true;
  }

  return (
    <>
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* left side */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* LOGO */}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div
                className="size-12 rounded-xl bg-primary/10 flex items-center justify-center 
              group-hover:bg-primary/20 transition-colors"
              >
                <MessageSquareCode className="size-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Create Account</h1>
              <p className="text-base-content/60">Get started with your free account</p>
            </div>
          </div>

          <form onSubmit={hanndler} className="space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Full Name</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="ri-user-line"></i>
                </div>
                <input
                  type="text"
                  className={`input input-bordered w-full pl-10`}
                  placeholder="John Doe"
                  value={inputData.fullname}
                  onChange={(e) => setInputData({ ...inputData, fullname: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MailCheck className="size-5 text-base-content/40" />
                </div>
                <input
                  type="email"
                  className={`input input-bordered w-full pl-10`}
                  placeholder="you@example.com"
                  value={inputData.email}
                  onChange={(e) => setInputData({ ...inputData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-base-content/40" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className={`input input-bordered w-full pl-10`}
                  placeholder="••••••••"
                  value={inputData.password}
                  onChange={(e) => setInputData({ ...inputData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="size-5 text-base-content/40" />
                  ) : (
                    <Eye className="size-5 text-base-content/40" />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={isSignUp}>
              {isSignUp ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-base-content/60">
              Already have an account?{" "}
              <Link to="/login" className="link link-primary">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* right side */}

      <AuthImagePattern
        title="Join our community"
        subtitle="Connect with friends, share moments, and stay in touch with your loved ones."
      />
    </div>
    </>
  );
}

export default SignUpPage;
