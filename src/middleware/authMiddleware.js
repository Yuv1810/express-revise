const jwt=require("jsonwebtoken");
module.exports=(req,res,next)=>{
    const authHeader = req.header("Authorization");
    const token = authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({message:"No token access denied"});
    }
    try{
        const decoded = jwt.verify(token,secretkey)
        req.user=decoded.user;
        next();
    }catch(err){
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}