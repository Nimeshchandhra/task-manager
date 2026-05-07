export default function TaskCard({task,updateStatus,deleteTask}){
  const isOverdue=task.dueDate&&new Date(task.dueDate)<new Date()&&task.status!=="DONE";

  const getBadgeStyle=()=>{
    if(task.status==="DONE")return"bg-green-100 text-green-700";
    if(task.status==="IN PROGRESS")return"bg-yellow-100 text-yellow-700";
    return"bg-gray-100 text-gray-700";
  };

  return(
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full relative group">
      <button 
        onClick={()=>deleteTask(task._id)} 
        className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors"
        title="Delete Task"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </button>

      <div className="mb-3 pr-8">
        <h3 className="text-lg font-bold text-gray-800 leading-tight">{task.title}</h3>
        <div className="flex gap-2 mt-2">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${getBadgeStyle()}`}>
            {task.status}
          </span>
          {isOverdue&&<span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">OVERDUE</span>}
        </div>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 flex-grow">{task.description}</p>
      
      <div className="flex justify-between items-center text-[11px] text-gray-400 mb-4 bg-gray-50 p-2 rounded border border-gray-100">
        <span>Assignee: <b className="text-gray-600">{task.assignedTo?.name||task.assignedTo?.email||"None"}</b></span>
        <span>Due: <b className="text-gray-600">{task.dueDate?new Date(task.dueDate).toLocaleDateString():"No date"}</b></span>
      </div>
      
      <div className="flex gap-2 mt-auto pt-4 border-t border-gray-50">
        <button onClick={()=>updateStatus(task._id,"TODO")} className="flex-1 bg-gray-50 hover:bg-gray-200 text-gray-700 py-1.5 rounded-lg text-xs font-bold transition border border-gray-200">TODO</button>
        <button onClick={()=>updateStatus(task._id,"IN PROGRESS")} className="flex-1 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 py-1.5 rounded-lg text-xs font-bold transition border border-yellow-200">IN PROGRESS</button>
        <button onClick={()=>updateStatus(task._id,"DONE")} className="flex-1 bg-green-50 hover:bg-green-100 text-green-700 py-1.5 rounded-lg text-xs font-bold transition border border-green-200">DONE</button>
      </div>
    </div>
  );
}