import mongoose from "mongoose";
import dns from "dns";

try {
  dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
} catch (e) {}

const connectDB = async () => {
  const primaryURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fitzone";
  const fallbackURI = "mongodb://127.0.0.1:27017/fitzone";

  try {
    const conn = await mongoose.connect(primaryURI, {
      serverSelectionTimeoutMS: 4000,
    });
    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`⚠️ Primary MongoDB connection failed. Switching to Local MongoDB...`);
    try {
      const fallbackConn = await mongoose.connect(fallbackURI, {
        serverSelectionTimeoutMS: 4000,
      });
      console.log(`✅ Local MongoDB Connected Successfully: ${fallbackConn.connection.host}`);
    } catch (fallbackError) {
      console.error("❌ Both Primary and Local Database Connections Failed:", fallbackError.message);
      if (process.env.NODE_ENV === "production") {
        process.exit(1);
      }
    }
  }
};

export default connectDB;