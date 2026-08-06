const express = require("express");
const session = require("express-session");

const app = express();
app.use(express.urlencoded({ extended: true }));

//Session middleware
app.use(
  session({
    secret: "mySecretKey", 
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }, 
  })
);

// Login route
app.post("/login", (req, res) => {
  const username = req.body.username || "Guest";
  req.session.userName = username;
  res.send(`Session started for ${username}`);
});

// Home route
app.get("/", (req, res) => {
  if (req.session.userName) {
    res.send(`Welcome back, ${req.session.userName}! <a href="/logout">Logout</a>`);
  } else {
    res.send(`
      <form method="post" action="/login">
        <input name="username" placeholder="Enter name">
        <button>Login</button>
      </form>
    `);
  }
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.send("You are logged out. Session ended.");
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));