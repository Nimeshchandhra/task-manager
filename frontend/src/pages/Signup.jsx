import {useState,useContext} from "react";
import {useNavigate,Link} from "react-router-dom";
import axiosClient from "../api/axiosClient";
import {AuthContext} from "../context/AuthContext";

export default function Signup(){

 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [role,setRole]=useState("MEMBER");

 const [error,setError]=useState("");
 const [loading,setLoading]=useState(false);

 const {login}=useContext(AuthContext);

 const nav=useNavigate();

 const handleSignup=async(e)=>{

  e.preventDefault();

  setError("");

  setLoading(true);

  try{

   const res=await axiosClient.post("/auth/register",{
    name,
    email,
    password,
    role
   });

   login(res.data.token);

   nav("/dashboard");

  }catch(err){

   setError(
    err.response?.data?.msg||
    "Failed to create account"
   );

  }finally{
   setLoading(false);
  }
 };

 return(
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

   <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">

    <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
     Create an Account
    </h2>

    {error&&<div className="bg-red-50 text-red-500 p-3 rounded-md text-sm mb-4 text-center border border-red-200">{error}</div>}

    <form onSubmit={handleSignup} className="space-y-5">

     <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>

      <input type="text" required autoFocus value={name} onChange={e=>setName(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors" placeholder="Jane Doe"/>
     </div>

     <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>

      <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors" placeholder="you@example.com"/>
     </div>

     <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>

      <input type="password" required minLength={6} value={password} onChange={e=>setPassword(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors" placeholder="••••••••"/>
     </div>

     <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Select Role</label>

      <select value={role} onChange={e=>setRole(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white">

       <option value="admin">Project Admin</option>
       <option value="member">Team Member</option>

      </select>
     </div>

     <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 mt-2">
      {loading?"Creating account...":"Sign Up"}
     </button>

    </form>

    <p className="mt-6 text-center text-sm text-gray-600">
     Already have an account? <Link to="/login" className="text-blue-600 hover:underline font-medium">Log in here</Link>
    </p>

   </div>

  </div>
 );
}