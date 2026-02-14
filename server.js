const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 3000;

// Serve frontend
app.use(express.static("public"));

// API to get poem lines
app.get("/api/poem", (req, res) => {
    const data = fs.readFileSync("poem.json");
    res.json(JSON.parse(data));
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
