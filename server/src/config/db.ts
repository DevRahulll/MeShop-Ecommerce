import mongoose from "mongoose";

export async function connToDB() {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("db connected");
}
