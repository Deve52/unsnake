
import {createUser,getUserByEmail} from "../DAO/user.dao.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import cookies from "cookie-parser"
import {config} from "../config/config.js"


export const registerController = async (req,res)=>{
    try{
        let {username,email,password,state,city} = req.body;

        let existingUser = await getUserByEmail(email);

        if(existingUser){
            return res.status(409).json({message:"User already exists"});//409 is conflict error
        }
        let hashedPassword = await bcrypt.hash(password,10);//10 is the salt rounds
        password = hashedPassword;
        let user = await createUser({username,email,password,state,city});

        let token = jwt.sign({id:user._id},config.JWT_SECRET,{expiresIn:"5hr"});
        res.cookie("token",token,{
            httpOnly:true,
            sameSite:"strict",  
        })
        console.log(res.cookie);
        

        return res.status(201).json({
            message:"User registered successfully",
            user:{
                id:user._id,
                username:user.username,
                email:user.email,
            },
            token
        });


    }catch(err){
        return res.status(500).json({message:"Internal server error", error: err.message});

    }
}

export const loginController = async (req,res)=>{
    try{
        let {email,password} = req.body; 
        let existingUser = await getUserByEmail(email);

        if(!existingUser){
            return res.status(400).json({message:"Invalid credential"});//bad request 400
        }
        if(bcrypt.compare(password,existingUser.password)){
            let token = jwt.sign({id:existingUser._id},config.JWT_SECRET,{expiresIn:"5hr"});
            res.cookie("token",token,{
                httpOnly:true,
                sameSite:"strict",  
            })
            return res.status(200).json({
                message:"User logged in successfully",
                existingUser:{
                    id:existingUser._id,
                    username:existingUser.username,
                    email:existingUser.email,
                },
                token
            });
        }else{
            return res.status(400).json({message:"Invalid credential"});//bad request 400
        }
    }catch(err){
        return res.status(500).json({message:"Internal server error", error: err.message});
    }
}