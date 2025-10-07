import express from 'express';
import dotenv from 'dotenv'
import router from './rourters/router.js';
import mongoose from 'mongoose';
import cors from 'cors'
dotenv.config()
await mongoose.connect(process.env.DBURL)
.then(()=>{
    console.log("database connected");  
})
const app = express();
const PORT = process.env.PORT 
app.use(cors());
app.use(express.json());
app.use(router)
app.listen(PORT, () => {
  console.log(`server running at${PORT}`);
});
