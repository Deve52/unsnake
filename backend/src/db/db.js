// import {config} from "../config/config.js"
import mongoose from "mongoose"
import {config} from "../config/config.js"



let db = async ()=>{
    try{
        await mongoose.connect(config.MONGODB_URL)
        console.log("Database connected"); 

    }catch(err){
        console.log("Error in connecting to database", err);
    }
   
}

export default db;