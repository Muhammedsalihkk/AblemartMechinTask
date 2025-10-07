import urlStoreModel from "../models/models.js";
import {nanoid} from "nanoid";
export const urlregiterService = async (url) => {
  try {
    const uniqString = nanoid(5);
    const shortUrl = `http://shorturl/${uniqString}`;
    const response = await urlStoreModel.create({
      ShortUrl: shortUrl,
      OgUrl: url,
    });
    return response
  } catch (error) {
     throw new Error(error.message); 
  }
};
export const urlgetService=async(id)=>{

    try {
        const response=await urlStoreModel.findById(id)
        if(response){
            response.clicks+=1
            response.save()
            return response.OgUrl
        }
        else{
            throw new Error("url not found")
        }
    } catch (error) {
        throw new Error(error.message)
    }
}
