const TelegramBot = require("node-telegram-bot-api");
const extractASIN = require("../utils/extractAsin.cjs");
const fetchPrice = require("../api/rainforest.cjs");
const Tracking = require("../database/trackingModel.cjs");

// BOT TOKEN
const token = "7754914002:AAHohbSJ5dsY_mZJRJ1CTjOQStiONDobAvc";

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "Welcome to Droplify! Send me any Amazon link to track price.");
});

bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;

    // Ignore non-link messages
    if (!text.includes("amazon")) return;

    const asin = extractASIN(text);

    if (!asin)
        return bot.sendMessage(chatId, "❌ Invalid Amazon link.");

    bot.sendMessage(chatId, `🔍 ASIN found: ${asin}\nFetching price...`);

    // Fetch product details
    const product = await fetchPrice(asin);
    if (!product)
        return bot.sendMessage(chatId, "❌ Error fetching product details.");

    const title = product.title;
    const price = product.buybox_winner?.price?.value || "Not Available";
    const image = product.main_image?.link;

    // Save tracking to DB
    if (price !== "Not Available") {
        await Tracking.findOneAndUpdate(
            { userId: chatId, asin },
            { lastPrice: price },
            { upsert: true }
        );
    }

    // Create message
    let textMessage = `📦 *${title}*\n\n💰 Price: ₹${price}\n\n🔗 https://amazon.in/dp/${asin}`;

    // Send product info
    if (image)
        await bot.sendPhoto(chatId, image, { caption: textMessage, parse_mode: "Markdown" });
    else
        await bot.sendMessage(chatId, textMessage, { parse_mode: "Markdown" });

    // ⭐ NEW MESSAGE → confirmation
    await bot.sendMessage(
        chatId,
        "🟢 *Tracking started!* I will notify you automatically whenever the price goes down. 💸",
        { parse_mode: "Markdown" }
    );
});

module.exports = bot;
