const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Deployment test successful");
});
console.log("HII")
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        uptime: process.uptime()
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});