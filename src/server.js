const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Hello from " + (process.env.APP_NAME || "My CI/CD Pipeline App"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
