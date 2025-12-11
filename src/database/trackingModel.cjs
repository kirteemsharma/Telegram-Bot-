const mongoose = require("mongoose");

const trackingSchema = new mongoose.Schema({
    userId: String,
    asin: String,
    lastPrice: Number
});

module.exports = mongoose.model("Tracking", trackingSchema);
