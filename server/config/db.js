import mongoose from "mongoose";
import dns from "dns";

// Configure public DNS to resolve MongoDB Atlas SRV records
try {
  dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
} catch (e) {}

const connectDB = async () => {
  const isProduction = process.env.NODE_ENV === "production";
  const primaryURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fitzone";
  const localFallbackURI = "mongodb://127.0.0.1:27017/fitzone";

  try {
    const conn = await mongoose.connect(primaryURI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Primary Database Connection Failed: ${error.message}`);

    if (!isProduction && primaryURI !== localFallbackURI) {
      console.warn("⚠️ Attempting fallback to local MongoDB (127.0.0.1:27017)...");
      try {
        const fallbackConn = await mongoose.connect(localFallbackURI, {
          serverSelectionTimeoutMS: 4000,
        });
        console.log(`✅ Connected to Local MongoDB: ${fallbackConn.connection.host}`);
        return;
      } catch (fallbackErr) {
        console.error("❌ Local fallback also failed:", fallbackErr.message);
      }
    }

    console.error("\n💡 SOLUTION FOR RENDER / CLOUD DEPLOYMENT:");
    console.error("1. Go to https://cloud.mongodb.com -> Network Access");
    console.error("2. Click '+ Add IP Address' -> Click 'ALLOW ACCESS FROM ANYWHERE' (0.0.0.0/0)");
    console.error("3. Click 'Confirm' and wait 30 seconds for it to become Active.\n");

    if (isProduction) {
      process.exit(1);
    }
  }
};

export default connectDB;