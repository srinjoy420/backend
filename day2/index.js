import express from 'express';

const app=express();
// Global middleware : applies to all routes

const logReq=(req,res,next)=>{
    console.log(req.url,req.method);
    next() // you have to do it othewise request will be stuck here
    
}

// app.use(logReq); // applying global middleware

app.use(express.json());

app.get('/',logReq,(req,res)=>{
    res.send('Hello from Express');
});
app.get('/ping',(req,res)=>{
    res.send('Hello ping');
});

app.listen(3000,()=>{
    console.log("server is running on port 3000");
});