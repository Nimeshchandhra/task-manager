const User=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

exports.signup=async(req,res)=>{
 try{
  const {name,email,password,role}=req.body;

  const existing=await User.findOne({email});
  if(existing) return res.status(400).json({msg:"User already exists"});

  const hashed=await bcrypt.hash(password,10);

  const user=new User({name,email,password:hashed,role});
  await user.save();
  
  const token=jwt.sign(
   {id:user._id,name:user.name,role:user.role},
   process.env.JWT_SECRET,
   {expiresIn:"1d"}
  );

  res.json({token});
 }catch(err){
  res.status(500).json({msg:"Error"});
 }
};

exports.login=async(req,res)=>{
 try{
  const {email,password}=req.body;

  const user=await User.findOne({email});
  if(!user) return res.status(400).json({msg:"User not found"});

  const isMatch=await bcrypt.compare(password,user.password);
  if(!isMatch) return res.status(400).json({msg:"Wrong password"});

  const token=jwt.sign(
   {id:user._id,name:user.name,role:user.role},
   process.env.JWT_SECRET,
   {expiresIn:"1d"}
  );

  res.json({token});
 }catch(err){
  res.status(500).json({msg:"Error"});
 }
};