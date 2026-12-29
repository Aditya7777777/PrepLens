import dotenv from "dotenv";
dotenv.config();
import app from "./src/app.js";
import connectToDB from "./src/config/database.js"

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
    try {
        await connectToDB();
    } catch {
        console.error("Failed to connect to MongoDB. Check MONGODB_URI and database availability.");
        process.exitCode = 1;
        return;
    }

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Listening on port ${PORT}`);
    });
}

startServer();