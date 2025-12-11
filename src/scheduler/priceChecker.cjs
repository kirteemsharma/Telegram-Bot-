const Tracking = require("../database/trackingModel.cjs");
const fetchAmazonPrice = require("../api/rainforest.cjs");
const bot = require("../bot/bot.cjs");

module.exports = function priceChecker() {
    setInterval(async () => {
        console.log("🔄 Checking price updates...");

        const tracked = await Tracking.find();

        for (let item of tracked) {
            const product = await fetchAmazonPrice(item.asin);
            if (!product) continue;

            const newPrice = product.buybox_winner?.price?.value;
            if (!newPrice) continue;

            if (newPrice < item.lastPrice) {
                bot.sendMessage(
                    item.userId,
                    `🔥 *Price Drop Alert!*\nNow: ₹${newPrice}\nWas: ₹${item.lastPrice}\n\n🔗 https://amazon.in/dp/${item.asin}`,
                    { parse_mode: "Markdown" }
                );

                item.lastPrice = newPrice;
                await item.save();
            }
        }
    }, 60 * 60 * 1000); // Runs hourly
};
