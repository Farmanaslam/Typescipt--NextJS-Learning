import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI as string);
    console.log(`DB Conected ${conn.connection.host}`);
  } catch (error) {
    console.log("Error occured in Connecting DB", error);
    process.exit(1);
  }
};
