const express=require("express");
const {verifyToken}=require("../middleware/authMiddleware");
const {createTask,getTasks,updateTask,deleteTask}=require("../controllers/taskController");

const router=express.Router();

router.post("/:projectId",verifyToken,createTask);
router.get("/:projectId",verifyToken,getTasks);
router.put("/:id",verifyToken,updateTask);
router.delete("/:id",verifyToken,deleteTask);

module.exports=router;