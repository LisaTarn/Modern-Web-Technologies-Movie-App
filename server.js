const express = require("express");
const session = require("express-session");
const app = express();
const path = require("path");

// import mongoose library
const mongoose = require("mongoose");

// Routers
const movieRoutes = require("./routes/movie");
const authRoutes = require("./routes/auth");

const PORT = process.env.PORT || 8000;

// MongoDB connection string
const CONNECTION_STRING = `mongodb+srv://dbUser:Turtle12@cluster0.1uh9s2u.mongodb.net/Group_project`;

// configure the server to use EJS template engine
app.set("view engine", "ejs");

// set the views directory for template engine views
app.set("views", path.join(__dirname, "views"));

// static public folder
app.use(express.static("public"));

// Middleware to parse JSON + URL encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// session for login
app.use(
  session({
    secret: "simpleSecret123",
    resave: false,
    saveUninitialized: false,
  })
);

// Make login status available in all EJS views
app.use((req, res, next) => {
  res.locals.isAuthenticated = !!req.session.user;
  res.locals.currentUser = req.session.user || null; // for username
  next();
});

// auth routes
app.use("/", authRoutes);

// Movie routes AFTER auth
app.use("/movies", movieRoutes);

// Home route
app.get("/", (req, res) => {
  res.redirect("/movies");
});

// Connect to DB
const connectDB = async () => {
  try {
    console.log(`Attempting to connect to DB`);

    mongoose
      .connect(CONNECTION_STRING)
      .then(() => console.log(`Database connection established successfully.`))
      .catch((err) => console.log(`Can't establish database connection: ${JSON.stringify(err)}`));
  } catch (error) {
    console.log(`Unable to connect to DB: ${error.message}`);
  }
};

const onServerStart = () => {
  console.log(`The server started running at http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop`);

  connectDB();
};

app.listen(PORT, onServerStart);
