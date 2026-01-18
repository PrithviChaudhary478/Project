import mongoose from "mongoose";

 async function connectDB(){
    try {
   const conn = await mongoose.connect("mongodb://localhost/27017/Batch12");
   console.log("Connected to DB:", conn.connection.host);
        
    } catch (error) {
        console.log("Error is connecting to DB:", error.message);
        process.exit(1);
    }
}

export default connectDB;