const Tipo = require("../models/Tipo");

function fechaValida(anio, mes, dia) {
    const fecha = new Date(anio, mes - 1, dia);

    return (
        fecha.getFullYear() === anio &&
        fecha.getMonth() === mes - 1 &&
        fecha.getDate() === dia
    );
}

function calcularPascua(anio) {

    const a = anio % 19;
    const b = anio % 4;
    const c = anio % 7;
    const d = (19 * a + 24) % 30;

    const dias = d + (2 * b + 4 * c + 6 * d + 5) % 7;

    const fecha = new Date(anio, 2, 15);
    fecha.setDate(15 + dias);

    return fecha;
}

exports.verificarFestivo = async (req, res) => {

    const anio = parseInt(req.params.anio);
    const mes = parseInt(req.params.mes);
    const dia = parseInt(req.params.dia);

    if (!fechaValida(anio, mes, dia)) {
        return res.json({ mensaje: "Fecha no válida" });
    }

    const tipos = await Tipo.find();

    let esFestivo = false;
    let nombreFestivo = "";

    // Festivos fijos
    for (let tipo of tipos) {
        for (let festivo of tipo.festivos) {

            if (festivo.dia == dia && festivo.mes == mes) {
                esFestivo = true;
                nombreFestivo = festivo.nombre;
            }

        }
    }

    // Calcular Pascua
    const pascua = calcularPascua(anio);

    // Sagrado Corazón (Pascua + 68 días)
    const sagradoCorazon = new Date(pascua);
    sagradoCorazon.setDate(pascua.getDate() + 68);

    if (sagradoCorazon.getDay() !== 1) {
        const dias = (8 - sagradoCorazon.getDay()) % 7;
        sagradoCorazon.setDate(sagradoCorazon.getDate() + dias);
    }

    if (
        sagradoCorazon.getDate() === dia &&
        sagradoCorazon.getMonth() + 1 === mes
    ) {
        esFestivo = true;
        nombreFestivo = "Sagrado Corazón de Jesús";
    }

    if (esFestivo) {
        res.json({
            mensaje: "Es festivo",
            nombre: nombreFestivo
        });
    } else {
        res.json({ mensaje: "No es festivo" });
    }

};