const Project=require("../models/Project");
const User=require("../models/User");

exports.createProject=async(req,res)=>{
  try{
    const {name,description}=req.body;

    const project=new Project({
      name,
      description,
      createdBy:req.user.id,
      members:[req.user.id]
    });

    await project.save();
    res.status(201).json(project);
  }catch(error){
    res.status(500).json({msg:"Server Error",error:error.message});
  }
};

exports.getProjects=async(req,res)=>{
  try{
    const projects=await Project.find({
      members:req.user.id
    }).populate("members","name email");

    res.json(projects);
  }catch(error){
    res.status(500).json({msg:"Server Error",error:error.message});
  }
};

exports.getProjectById=async(req,res)=>{
  try{
    const project=await Project.findById(req.params.id).populate("members","name email");
    
    if(!project){
      return res.status(404).json({msg:"Project not found"});}

    if(!project.members.some(member=>member._id.toString()===req.user.id)&&req.user.role!=="admin"){
      return res.status(403).json({msg:"Not authorized to view this project"});}

    res.json(project);
  }catch(error){
    res.status(500).json({msg:"Server Error",error:error.message});
  }
};

exports.addMember=async(req,res)=>{
  try{
    const {email}=req.body;
    const user=await User.findOne({email});

    if(!user){
      return res.status(404).json({msg:"User not found"});}

    const project=await Project.findById(req.params.projectId);

    if(!project){
      return res.status(404).json({msg:"Project not found"});}

    if(!project.members.includes(user._id)){
      project.members.push(user._id);
      await project.save();
    }

    res.json(project);
  }catch(err){
    console.log(err);
    res.status(500).json({msg:"Error"});
  }
};