module.exports = function extractASIN(url) {
    const regex = /(?:dp|gp\/product)\/([A-Z0-9]{10})/;
    const match = url.match(regex);
    return match ? match[1] : null;
};
