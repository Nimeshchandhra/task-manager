import {useNavigate} from "react-router-dom";
import {useContext} from "react";
import {AuthContext} from "../context/AuthContext";

export default function Navbar(){
  const nav=useNavigate();
  const {logout,user}=useContext(AuthContext);

  const handleLogout=()=>{
    logout();
    nav("/");
  };

  return(
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
      <h2
        className="text-xl font-bold text-gray-800 cursor-pointer hover:text-blue-600 transition-colors m-0 flex items-center gap-2"
        onClick={()=>nav("/dashboard")}
      >
        <span className="text-blue-600">⚡</span> Team Task Manager
      </h2>

      <div className="flex items-center gap-6">
        {user&&(
          <span className="hidden md:block text-sm font-medium text-gray-600">
            {user.name} <span className="text-gray-400 font-normal">({user.role})</span>
          </span>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 border border-red-100 rounded-lg text-sm font-semibold transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}