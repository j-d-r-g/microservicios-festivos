const Tipo = require('../models/Tipo');

// Validar si la fecha existe
function fechaValida(anio, mes, dia) {
    const fecha = new Date(anio, mes - 1, dia);

    return (
        fecha.getFullYear() === anio &&
        fecha.getMonth() === mes - 1 &&
        fecha.getDate() === dia
    );
}

// Calcular fecha de Pascua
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

// Función principal
exports.verificarFestivo = async (anio, mes, dia) => {

    if (!fechaValida(anio, mes, dia)) {
        return { mensaje: "Fecha no válida" };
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

    // Sagrado Corazón (68 días después de Pascua)
    const sagradoCorazon = new Date(pascua);
    sagradoCorazon.setDate(pascua.getDate() + 68);

    // Ajustar al siguiente lunes si no cae lunes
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

    // Resultado final
    if (esFestivo) {
        return {
            mensaje: "Es festivo",
            nombre: nombreFestivo
        };
    } else {
        return { mensaje: "No es festivo" };
    }
};