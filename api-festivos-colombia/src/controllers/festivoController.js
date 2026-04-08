const festivoService = require("../services/festivoService");

exports.verificarFestivo = async (req, res) => {

    const anio = parseInt(req.params.anio);
    const mes = parseInt(req.params.mes);
    const dia = parseInt(req.params.dia);

    const resultado = await festivoService.verificarFestivo(anio, mes, dia);

    res.json(resultado);
    console.log(req.params);
};