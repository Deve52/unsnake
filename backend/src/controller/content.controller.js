import userContentModel from "../model/userContent.model.js";
import {uploadImage} from "../services/storage.service.js";

export const uploadContentController = async (req,res)=>{
    let { description }= req.body;
    try{
        let userId = req.user.id;
        let file = req.file.buffer.toString('base64');//converting buffer to base64 string
        let fileName = req.file.originalname;
        let description = description || "";

        let response = await uploadImage(file,fileName)
        console.log(response);
        
    }catch(err){
        return res.status(500).json({message:"Internal server error", error: err.message});
    }
}