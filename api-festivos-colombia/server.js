const express = require("express");
const mongoose = require("mongoose");

const festivoRoutes = require("./src/routes/festivoRoutes");

const app = express();
const PORT = 3000;

// Rutas
app.use("/", festivoRoutes);

app.get("/", (req, res) => {
    res.send("API de festivos Colombia funcionando");
});

// Conexión a Mongo y arranque del servidor
mongoose.connect("mongodb://mongo-db:27017/festivos")
.then(() => {
    console.log("MongoDB conectado");

    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
})
.catch(err => {
    console.error("Error conectando a MongoDB:", err);
});