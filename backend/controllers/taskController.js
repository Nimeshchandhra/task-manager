const Task=require("../models/Task");
const User=require("../models/User");

exports.createTask=async(req,res)=>{
  try{
    const {title,description,assignedTo,dueDate}=req.body;
    const taskData={
      title,
      description,
      projectId:req.params.projectId
    };

    if(assignedTo) taskData.assignedTo=assignedTo;
    if(dueDate) taskData.dueDate=dueDate;

    const task=new Task(taskData);
    await task.save();
    res.status(201).json(task);
  }catch(err){
    console.error("Error check:", err);
    res.status(500).json({msg:"Error",details:err.message});
  }
};

exports.getTasks=async(req,res)=>{
  try{
    const tasks=await Task.find({projectId:req.params.projectId}).populate("assignedTo","name email");
    res.json(tasks);
  }catch(err){
    res.status(500).json({msg:"Error",details:err.message});
  }
};

exports.updateTask=async(req,res)=>{
  try{
    const task=await Task.findById(req.params.id);
    if(!task)return res.status(404).json({msg:"Task not found"});

    if(task.assignedTo&&task.assignedTo.toString()!==req.user?.id&&req.user?.role!=="admin"){
      return res.status(403).json({msg:"Not allowed"});}

    const {status,description,dueDate}=req.body;
    if(status)task.status=status;
    if(description)task.description=description;
    if(dueDate)task.dueDate=dueDate;

    await task.save();
    res.json(task);
  }catch(err){
    res.status(500).json({msg:"Error",details:err.message});
  }
};

exports.deleteTask=async(req,res)=>{
  try{
    await Task.findByIdAndDelete(req.params.id);
    res.json({msg:"Deleted"});
  }catch(err){
    res.status(500).json({msg:"Error",details:err.message});
  }
};