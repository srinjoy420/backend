import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import router  from "./routers/auth.routes.js"
import taskrouter from "./routers/task.routes.js";


const app=express();
app.use(cookieParser("codebysrinjoy"));
app.use(express.json());
app.use(session({
    secret:"mysscsecret",
    saveUninitialized:false,
    resave:false,
    cookie:{maxAge:1000*60*60*24},
}))


app.get("/",(req,res)=>{
    // res.send("hello world express");
    console.log(req.session);
    console.log(session.id);

    
    

})
 app.use("/api/v1/auth",router)
 app.use("/api/v1/task",taskrouter)
// app.get("/login",(req,res)=>{
//     req.session.user={
//         name:"srinjoy",
//         age:23
//     }
//     res.json({
//         user:req.session.user
//     })  
// }) //store in session

// app.get("/user",(req,res)=>{
//     res.json({
//         user:req.session.destroy
//     })
// })

app.listen(3000,()=>{
    console.log("server started on port 3000");
});