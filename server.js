require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;

// Permitir CORS desde el front (puedes endurecer esto luego)
app.use(cors());
app.use(express.json());

/**
 * GET /api/grades?symbol=AAPL
 * Proxy hacia FinancialModelingPrep
 */
app.get("/api/grades", async (req, res) => {
    const symbol = req.query.symbol;
    if (!symbol) {
        return res.status(400).json({ error: "symbol query parameter is required" });
    }

    try {
        const apiKey = process.env.FMP_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: "Missing FMP_API_KEY in environment" });
        }

        const url = `https://financialmodelingprep.com/stable/grades?symbol=${encodeURIComponent(symbol)}&apikey=${apiKey}`;
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        console.error("Error fetching grades:", error.response?.data || error.message);
        res.status(500).json({ error: "Failed to fetch data from upstream API" });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
