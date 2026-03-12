const express = require("express");
const mongoose = require("mongoose");

const festivoRoutes = require("./src/routes/festivoRoutes");

const app = express();
const PORT = 3000;

// conexión a MongoDB
mongoose.connect("mongodb://localhost:27017/festivos")
.then(() => console.log("MongoDB conectado"))
.catch(err => console.log(err));

app.use("/", festivoRoutes);

app.get("/", (req, res) => {
    res.send("API de festivos Colombia funcionando");
});



app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});