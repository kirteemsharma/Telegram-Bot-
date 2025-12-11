const MONGO_URI = "mongodb+srv://Skoda2005pass:Skoda2024pass@cluster0.y82m74y.mongodb.net/droplify?retryWrites=true&w=majority&appName=Cluster0";
const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("✅ Connected to MongoDB Atlas");
    } catch (err) {
        console.error("❌ MongoDB Error:", err);
    }
}

module.exports = connectDB;
