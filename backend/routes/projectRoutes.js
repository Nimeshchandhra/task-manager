const express=require("express");
const router=express.Router();

const {createProject,getProjects,addMember,getProjectById}=require("../controllers/projectController");
const {verifyToken,isAdmin}=require("../middleware/authMiddleware");

router.get("/",verifyToken,getProjects);
router.get("/:id",verifyToken,getProjectById);

router.post("/",verifyToken,isAdmin,(req,res,next)=>{
  if(!req.body.name){
    return res.status(400).json({msg:"Project name required"});}
  next();
},createProject);

router.put("/:projectId/member",verifyToken,isAdmin,addMember);

module.exports=router;