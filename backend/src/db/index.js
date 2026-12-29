import mongoose from "mongoose"


 const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    // unique jaise constraints ke indexes DB mein bana do
    await mongoose.syncIndexes();
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1); // DB ke bina server chalane ka fayda nahi
  }
};
export default connectDB;