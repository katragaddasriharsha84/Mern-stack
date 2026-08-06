const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Login
app.post("/login", (req, res) => {
    const user = req.body.username || "Guest";

    res.cookie("username", user, {
        maxAge: 6000000
    });

    res.send(`Cookie set! Welcome to the website, Mr. ${user}`);
});

// Home
app.get("/", (req, res) => {
    const user = req.cookies.username;

    if (user) {
        res.send(`Welcome back Mr. ${user}`);
    } else {
        res.send("Hello! Please login. Session expired.");
    }
});

// Logout
app.get("/logout", (req, res) => {
    res.clearCookie("username");
    res.send("Logged out. Cookie cleared.");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});