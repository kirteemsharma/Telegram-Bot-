const bot = require("./bot/bot.cjs");
const connectDB = require("./database/connect.cjs");
const priceChecker = require("./scheduler/priceChecker.cjs");

// Connect to MongoDB
connectDB();

// Start scheduled price checking
priceChecker();

console.log("🚀 Droplify Bot Started");
