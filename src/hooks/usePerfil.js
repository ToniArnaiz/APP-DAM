import { useState } from "react";
import { monedas } from "../data/monedas.js";

const clavePerfil = "vianda.perfil";

function cargarPerfil() {
    const vacio = { usuario: "", nombre: "", apellidos: "", moneda: "EUR" };
    try {
        const datos = localStorage.getItem(clavePerfil);
        if (datos === null) return { perfil: vacio, mensaje: "" };

        const { usuario, nombre, apellidos, moneda } = JSON.parse(datos);
        if (typeof usuario === "string" && typeof nombre === "string" && typeof apellidos === "string") {
            const monedaValida = monedas.find((opcion) => opcion.codigo === moneda);
            return {
                perfil: { usuario, nombre, apellidos, moneda: monedaValida ? moneda : vacio.moneda },
                mensaje: "",
            };
        }
        return { perfil: vacio, mensaje: "Les dades del perfil no són vàlides." };
    } catch {
        return { perfil: vacio, mensaje: "No s'ha pogut carregar el perfil." };
    }
}

export default function usePerfil() {
    const [{ perfil, mensaje }, setEstado] = useState(cargarPerfil);

    function cambiarCampo(evento) {
        const { name, value } = evento.target;
        setEstado({ perfil: { ...perfil, [name]: value }, mensaje: "" });
    }

    function guardarPerfil(evento) {
        evento.preventDefault();
        try {
            localStorage.setItem(clavePerfil, JSON.stringify(perfil));
            setEstado({ perfil, mensaje: "Perfil desat en aquest navegador." });
        } catch {
            setEstado({ perfil, mensaje: "No s'ha pogut desar el perfil. Torna-ho a provar." });
        }
    }

    const simbolo = monedas.find((opcion) => opcion.codigo === perfil.moneda).simbolo;
    return { perfil, simbolo, mensaje, cambiarCampo, guardarPerfil };
}
