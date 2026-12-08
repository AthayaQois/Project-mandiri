require("dotenv").config();
const express = require("express");
const notesRoutes = require("./routes/notesRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Express Notes API";

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: APP_NAME,
    status: "running",
    endpoint: "/api/notes"
  });
});

app.use("/api/notes", notesRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Endpoint tidak ditemukan"
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: "error",
    message: "Terjadi kesalahan pada server"
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} berjalan di http://localhost:${PORT}`);
});