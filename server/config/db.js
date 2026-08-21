import mongoose from "mongoose";
import dns from "dns";
import { autoSeedData } from "./autoSeed.js";

// Configure public DNS to resolve MongoDB Atlas SRV records
try {
  dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
} catch (e) {}

let isConnecting = false;

const connectDB = async () => {
  if (isConnecting || mongoose.connection.readyState === 1) return;
  isConnecting = true;

  const primaryURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fitzone";
  const localFallbackURI = "mongodb://127.0.0.1:27017/fitzone";

  try {
    const conn = await mongoose.connect(primaryURI, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
    isConnecting = false;

    // Automatically seed data on first connection
    await autoSeedData();
  } catch (error) {
    isConnecting = false;
    console.error(`❌ Primary Database Connection Failed: ${error.message}`);

    // Try local fallback if not on local already
    if (primaryURI !== localFallbackURI) {
      console.warn("⚠️ Attempting fallback to local MongoDB (127.0.0.1:27017)...");
      try {
        const fallbackConn = await mongoose.connect(localFallbackURI, {
          serverSelectionTimeoutMS: 3000,
        });
        console.log(`✅ Connected to Local MongoDB: ${fallbackConn.connection.host}`);
        await autoSeedData();
        return;
      } catch (fallbackErr) {
        console.warn("ℹ️ Local fallback unavailable (normal on cloud hosting).");
      }
    }

    // Schedule retry in 10 seconds without crashing the server process
    console.log("🔄 Will retry database connection in 10 seconds...");
    setTimeout(connectDB, 10000);
  }
};

export default connectDB;