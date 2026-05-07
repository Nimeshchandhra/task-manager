import {useEffect,useState,useContext} from "react";
import {useParams,Navigate,Link} from "react-router-dom";
import axiosClient from "../api/axiosClient";
import {AuthContext} from "../context/AuthContext";

import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";

export default function Project(){
  const {id}=useParams();

  const [tasks,setTasks]=useState([]);
  const [members,setMembers]=useState([]);
  
  const [title,setTitle]=useState("");
  const [description,setDescription]=useState("");
  const [dueDate,setDueDate]=useState("");
  const [assignedTo,setAssignedTo]=useState("");
  
  const [memberEmail,setMemberEmail]=useState("");

  const {user,loading:authLoading}=useContext(AuthContext);

  const fetchProjectData=async()=>{
    try{
      const taskRes=await axiosClient.get("/tasks/"+id);
      setTasks(taskRes.data);

      const projRes=await axiosClient.get("/projects/"+id);
      setMembers(projRes.data.members||[]);
    }catch(err){
      console.error(err);
    }
  };

  useEffect(()=>{
    fetchProjectData();
  },[id]);

  const createTask=async()=>{
    if(!title){
      return alert("Task title required");}

    try{
      await axiosClient.post("/tasks/"+id,{
        title,
        description,
        dueDate,
        assignedTo,
        projectId:id
      });

      setTitle("");
      setDescription("");
      setDueDate("");
      setAssignedTo("");
      fetchProjectData();
    }catch(err){
      console.error("Backend Error Details:",JSON.stringify(err.response?.data));
      alert(err.response?.data?.msg||"Failed to create task");
    }
  };

  const updateStatus=async(taskId,status)=>{
    try{
      await axiosClient.put("/tasks/"+taskId,{status});
      fetchProjectData(); 
    }catch(err){
      console.error(err);
    }
  };

  const deleteTask=async(taskId)=>{
    if(!window.confirm("Delete this task?")){
      return;}
      
    try{
      await axiosClient.delete("/tasks/"+taskId);
      fetchProjectData();
    }catch(err){
      alert("Failed to delete task");
    }
  };

  const addMember=async()=>{
    if(!memberEmail){
      return alert("Enter member email");}

    try{
      await axiosClient.put("/projects/"+id+"/member",{email:memberEmail});
      setMemberEmail("");
      alert("Member added successfully!");
    }catch(err){
      alert(err.response?.data?.msg||"Failed to add member");
    }
  };

  if(authLoading){
    return <div className="text-center py-10 animate-pulse">Authenticating...</div>;}
  
  if(!user){
    return <Navigate to="/"/>;}

  return(
    <div className="min-h-screen bg-gray-50 pb-12">
      <Navbar/>

      <div className="max-w-6xl mx-auto px-6 mt-8">
        <div className="mb-8">
          <Link to="/dashboard" className="text-blue-600 text-sm font-medium hover:underline mb-2 inline-block">← Back to Dashboard</Link>
          <h2 className="text-3xl font-bold text-gray-800">Project Workspace</h2>
          <p className="text-gray-500">Manage your tasks and team collaboration</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Create Task</h3>
            <input
              placeholder="Task title"
              value={title}
              onChange={e=>setTitle(e.target.value)}
              className="w-full mb-3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-xs font-bold text-gray-500 ml-1">ASSIGN TO</label>
                <select 
                  value={assignedTo} 
                  onChange={e=>setAssignedTo(e.target.value)} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none bg-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Unassigned</option>
                  {members.map(m=>(
                    <option key={m._id} value={m._id}>{m.name||m.email}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 ml-1">DUE DATE</label>
                <input 
                  type="date" 
                  value={dueDate} 
                  onChange={e=>setDueDate(e.target.value)} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
                />
              </div>
            </div>

            <textarea
              placeholder="Description"
              value={description}
              onChange={e=>setDescription(e.target.value)}
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg h-24 resize-none focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
            <button
              onClick={createTask}
              className="bg-gray-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors w-full md:w-auto"
            >
              Add Task
            </button>
          </div>

          {user?.role==="admin"&&(
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Add Team Member</h3>
              <input
                placeholder="Member email address"
                type="email"
                value={memberEmail}
                onChange={e=>setMemberEmail(e.target.value)}
                className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
              <button
                onClick={addMember}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors w-full md:w-auto"
              >
                Add Member
              </button>
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Tasks</h3>
        
        {tasks.length===0?(
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500">No tasks yet. Create one above!</p>
          </div>
        ):(
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map(task=>(
              <TaskCard 
                key={task._id} 
                task={task} 
                updateStatus={updateStatus}
                deleteTask={deleteTask}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}