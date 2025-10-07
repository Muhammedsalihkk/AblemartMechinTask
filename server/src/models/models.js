import mongoose, { Schema } from "mongoose";

const UrlSchema=new Schema({
    OgUrl:{type:String},
    ShortUrl:{type:String},
    clicks: { type: Number, default: 0 }
},{timestamps:true})
const urlStoreModel=mongoose.model("urlCollection",UrlSchema)
export default urlStoreModel