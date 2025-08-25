// dms.js
const express = require("express");
const app = express();

app.get("/api/documents", (req, res) => {
  res.json([
    { docId: "D001", title: "Manual Pump", department: "Maintenance" },
    { docId: "D002", title: "Generator Specs", department: "Operations" },
  ]);
});

app.listen(3001, () => console.log("📂 Mock DMS running on 3001"));
