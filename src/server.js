import { momentApp } from "./app.js";
import { connectDB } from "./config/db.js";



const mongodb_uri = process.env.MONGODB_URI 
const serverPort = 5051;

(async function(){
     await connectDB(mongodb_uri)
})()

(async function(){
    await connectRedis()
})()

momentApp.listen(serverPort, ()=> {
    console.log(`Server started at port: ${serverPort || 5052}`);
})