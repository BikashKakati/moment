import { momentApp } from "./app.js";
import { connectDB } from "./config/db.js";
import { connectRedis } from "./config/redis.js";



const mongodb_uri = process.env.MONGODB_URI 
const serverPort = 5051;

await connectDB(mongodb_uri);
await connectRedis();

momentApp.listen(serverPort, ()=> {
    console.log(`Server started at port: ${serverPort || 5052}`);
})