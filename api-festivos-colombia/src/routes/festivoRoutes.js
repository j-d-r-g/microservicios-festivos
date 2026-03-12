const express = require("express");
const router = express.Router();

const festivoController = require("../controllers/festivoController");

router.get("/festivos/:anio/:mes/:dia", festivoController.verificarFestivo);

module.exports = router;