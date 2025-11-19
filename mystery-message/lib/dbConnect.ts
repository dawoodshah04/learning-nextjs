import mongoose from "mongoose";

type ConnectionObject = {
    isConnected?:number
}


// main concept in nextjs is edge runtime 
// in which multiple connections can be 
// established with db which can slow
// down the performance
// so it's better to check the existing
// connections
const connection : ConnectionObject = {}

async function dbConnect() : Promise<void> {
    
    if (connection.isConnected) {
        console.log("Already connected to DB");
    }

    try {
        const db = await mongoose.connect(process.env.MONGODB_URL || "")

        console.log(db.connections)
        
        connection.isConnected = db.connections[0].readyState;
        console.log("DB connected Successfully!")
    } catch (error) {
        console.log("DB Connection Failed",error);
        process.exit(1);
    }
}

export default dbConnect;