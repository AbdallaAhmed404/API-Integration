// maximo.js
const express = require("express");
const app = express();
app.use(express.json());

app.post("/maxrest/rest/os/MXASSET", (req, res) => {
  console.log("📥 Received in Maximo Mock:", req.body);
  res.json({ data: req.body });
});

app.listen(3002, () => console.log("⚙️ Mock Maximo running on 3002"));
