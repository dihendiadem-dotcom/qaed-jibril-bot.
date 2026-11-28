
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("👑 QAED JIBRIL BOT DATABASE IS ONLINE!");
});

app.get("/stats", (req, res) => {
  res.json({
    project: "QAED JIBRIL",
    status: "online",
    bot: "@Tarek786bot"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started on port " + PORT);
});
