const express=require("express");
const cors=require("cors");
require("dotenv").config();

const connectDB=require("./config/db");

const app=express();

app.use(express.json());
app.use(cors());

connectDB();

// Routes
app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/projects",require("./routes/projectRoutes"));
app.use("/api/tasks",require("./routes/taskRoutes"));

// Health check
app.get("/",(req,res)=>{
 res.send("API Running");
});

const PORT=process.env.PORT||5000;

app.listen(PORT,()=>console.log("Server running on "+PORT));