const axios = require("axios");

async function fetchAmazonPrice(asin) {
    const API_KEY = "6E835118DFEC49959DC6D8FF25037CC4";

    try {
        const url = `https://api.rainforestapi.com/request?api_key=${API_KEY}&type=product&amazon_domain=amazon.in&asin=${asin}`;
        const res = await axios.get(url);
        return res.data.product;
    } catch (err) {
        console.error("API Error:", err.message);
        return null;
    }
}

module.exports = fetchAmazonPrice;
