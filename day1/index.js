import express from 'express';

const app=express();
app.use(express.json());

const port=3000
app.get("/",(req,res)=>{
    // res.send("hello world express");
    console.log({
        params:req.params,
        query:req.query,
        
    });
    // res.json({
    //     message:"hello world express",
    // })
    res.send("<h1 style='color:red'>hello world express</h1>")
})
app.post("/create",(req,res)=>{
    const {name}=req.body;
    console.log(req.headers);
    
    res.json({
        message:"data created successfully",
        name:name,
    });
})

app.listen(port,()=>{
    console.log("server is running on",port);
});