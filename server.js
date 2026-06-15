const express = require("express");
const cors = require("cors");

const app = express();

// ✅ Allow frontend requests
app.use(cors());

app.use(express.json());

const validUser = "admin";
const validPass = "123456";

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === validUser && password === validPass) {
        res.json({ message: "Login successful" });
    } else {
        res.json({ message: "Invalid credentials" });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});