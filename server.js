const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware untuk melayani file static (HTML, CSS, JS, gambar)
app.use(express.static(path.join(__dirname, "public")));

// Route utama (opsional, karena index.html otomatis dilayani)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "HTML D1.html"));
});

app.listen(PORT, () => {
  console.log(`Server running di http://localhost:${PORT}`);
});
