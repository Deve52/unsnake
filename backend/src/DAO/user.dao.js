import mongoose from "mongoose";
import userSchema from "../model/user.model.js";
import e from "express";

export const createUser = async (data)=>{
    return await userSchema.create({
        username:data.username,
        email:data.email,
        password:data.password,
        state:data.state,
        city:data.city,
        role:data.role
    })
}
export const getUserByEmail = async (email)=>{
    return await userSchema.findOne({email:email})
}