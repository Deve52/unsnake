import ImageKit from "imagekit";
import {config} from "../config/config.js";

// SDK initialization
let imagekit = new ImageKit({
    publicKey : config.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint : config.IMAGEKIT_URL_ENDPOINT,
    privateKey : config.IMAGEKIT_PRIVATE_KEY
});


// Upload function internally uses the ImageKit.io javascript SDK
export const uploadImage = (file,fileName)=>{
    return new Promise((resolve,reject)=>{
        imagekit.upload({
            file : file, //required
            fileName : fileName,   //required
            folder: "/SnakeImages/",  //optional
        }, (resolve,reject)=>{
            if(reject){
                console.log("Error in uploading image", reject);
                return reject(reject);
            }else{
                console.log("Image uploaded successfully", resolve);
                return resolve(resolve);
            }

        })
    })
}