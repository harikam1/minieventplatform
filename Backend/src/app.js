const express = require("express");
const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");

const app = express();

app.use(express.json());

app.use("/api", eventRoutes);
app.use("/api", registrationRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running successfully");
});

module.exports = app;
