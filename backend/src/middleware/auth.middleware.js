import jwt from "jsonwebtoken";
import {config} from "../config/config.js"
export const authMiddleware = (req,res,next)=>{
    let token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"Unauthorized"});
    }
    try{
        let decoded = jwt.verify(token,config.JWT_SECRET)
        req.user = decoded;
        next();
    }catch(err){
        return res.status(401).json({message:"Unauthorized",error:err.message});
    }
}