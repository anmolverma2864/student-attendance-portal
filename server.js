
const express=require("express");
const path=require("path");
const app=express();
const PORT=process.env.PORT||10000;

app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));

let attendance=[];

app.post("/api/login",(req,res)=>{
  const {username,password}=req.body;
  if(username==="student" && password==="123456"){
    return res.json({success:true,role:"student"});
  }
  if(username==="admin" && password==="admin123"){
    return res.json({success:true,role:"admin"});
  }
  res.status(401).json({success:false,message:"Invalid credentials"});
});

app.post("/api/attendance",(req,res)=>{
  attendance.push({
    name:req.body.name||"Student",
    time:new Date().toISOString(),
    status:"Pending"
  });
  res.json({success:true});
});

app.get("/api/attendance",(_,res)=>res.json(attendance));

app.listen(PORT,()=>console.log("Running on "+PORT));
