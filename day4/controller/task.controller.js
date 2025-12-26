export const createtask=(req,res)=>{
    const {title,des}=req.body;

    const newtask={
        id:crypto.randomUUID(),
        title:title,
        description:des,
        username:req.session.user.username,
        complete:false
    }

    // write tasks
    res.status(201).json({
        
    })
}