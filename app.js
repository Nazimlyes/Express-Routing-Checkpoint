const express = require("express");
const path = require("path");
const workingHours = require("./middleware/workingHours");

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(workingHours);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
