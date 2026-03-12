package com.festivos.festivosapi.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.festivos.festivosapi.entity.CalendarioEntity;
import com.festivos.festivosapi.model.Festivo;
import com.festivos.festivosapi.service.FestivoService;

@RestController
@RequestMapping("/api/festivos")
public class FestivoController {

    @Autowired
    private FestivoService festivoService;

    @GetMapping("/obtener/{anio}")
    public List<Festivo> obtenerFestivos(@PathVariable int anio) {

        return festivoService.obtenerFestivos(anio);

    }

    @GetMapping("/calendario/{anio}")
public boolean generarCalendario(@PathVariable int anio) {

    return festivoService.generarCalendario(anio);

}

@GetMapping("/calendario/consultar")
public List<CalendarioEntity> obtenerCalendario() {

    return festivoService.obtenerCalendario();

}

}