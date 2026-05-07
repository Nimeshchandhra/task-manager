import {useEffect,useState,useContext} from "react";
import {Link,useNavigate} from "react-router-dom";
import axiosClient from "../api/axiosClient";
import {AuthContext} from "../context/AuthContext";

export default function Dashboard(){
  const [projects,setProjects]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [isModalOpen,setIsModalOpen]=useState(false);
  const [name,setName]=useState("");
  const [description,setDescription]=useState("");
  const {user,logout}=useContext(AuthContext);
  const nav=useNavigate();

  useEffect(()=>{
    const fetchProjects=async()=>{
      try{
        const res=await axiosClient.get("/projects");
        setProjects(res.data);
      }catch(err){
        setError("Failed to load projects");
      }finally{
        setLoading(false);
      }
    };
    fetchProjects();
  },[]);

  const handleLogout=()=>{
    logout();
    nav("/");
  };

  const handleCreateProject=async()=>{
    if(!name){
      return alert("Project name required");}
    try{
      const res=await axiosClient.post("/projects",{name,description});
      setProjects([...projects,res.data]);
      setIsModalOpen(false);
      setName("");
      setDescription("");
    }catch(err){
      alert(err.response?.data?.msg||"Failed to create project");
    }
  };

  return(
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Team Task Manager</h1>
        <div className="flex items-center gap-4">
          <span className="hidden md:block text-sm font-medium text-gray-600">{user.name} <span className="text-gray-400 font-normal">({user.role})</span></span>
          <button onClick={handleLogout} className="px-4 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition text-sm font-medium">Logout</button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-sm text-gray-500">Total Projects</p>
            <h2 className="text-3xl font-bold mt-2">{projects.length}</h2>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-sm text-gray-500">Role</p>
            <h2 className="text-3xl font-bold mt-2">{user?.role}</h2>
          </div>
        </div>

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Your Projects</h2>
          {user?.role==="admin"&&(
            <button onClick={()=>setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm">+ Create Project</button>
          )}
        </div>

        {error&&<div className="bg-red-50 text-red-500 p-4 rounded-lg mb-6 border border-red-200">{error}</div>}

        {loading?(
          <div className="flex justify-center py-20 text-gray-500 animate-pulse">Loading workspace...</div>
        ):projects.length===0?(
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-500 text-sm">{user?.role==="admin"?"Create your first project":"Wait for admin to add you"}</p>
          </div>
        ):(
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project=>(
              <Link key={project._id} to={"/project/"+project._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all group">
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">{project.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description||"No description"}</p>
                <div className="flex justify-between items-center text-xs text-gray-400 border-t pt-4">
                  <span>{project.members?.length||1} Members</span>
                  <span>View →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      {isModalOpen&&(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 px-4">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Create New Project</h3>
            <input placeholder="Project Name" value={name} onChange={e=>setName(e.target.value)} className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"/>
            <textarea placeholder="Description (Optional)" value={description} onChange={e=>setDescription(e.target.value)} className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-lg h-24 resize-none focus:ring-2 focus:ring-blue-500 outline-none transition-all"/>
            <div className="flex justify-end gap-3">
              <button onClick={()=>{setIsModalOpen(false);setName("");setDescription("");}} className="px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors">Cancel</button>
              <button onClick={handleCreateProject} className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}