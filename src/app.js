const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();

//  Middleware 
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for EJS form submissions
app.use(cookieParser());

//  View Engine (EJS) 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//  Static Files 
app.use(express.static(path.join(__dirname, "public")));

//  API Routes 
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

//  EJS Page Routes 
app.use("/", require("./routes/viewRoutes"));

// Central Error Handler 
app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.status || 500;
  const message = err.message || "Something went wrong";

  // if it's an API call return JSON
  if (req.originalUrl.startsWith("/api")) {
    return res.status(status).json({ error: message });
  }
  res.status(status).render("pages/error", { message });
});

module.exports = app;