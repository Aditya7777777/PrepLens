import dotenv from "dotenv";
dotenv.config();
import app from "./src/app.js";
import connectToDB from "./src/config/database.js"

const PORT = 3000;
connectToDB();

app.listen(PORT,()=>{
    console.log('Listening to port 3000');
})