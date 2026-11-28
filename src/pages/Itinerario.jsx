import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Itinerario() {
    const { state } = useLocation();
    const actividades = state?.actividades ?? [];
    const [fechaSeleccionada] = useState(() => {
        const hoy = new Date().toLocaleDateString("sv-SE");
        const fechas = actividades
            .map(actividad => actividad.fecha?.slice(0, 10))
            .filter(Boolean)
            .sort();

        const primeraFecha = fechas[0];
        const ultimaFecha = fechas.at(-1);

        if (primeraFecha && hoy < primeraFecha) return primeraFecha;
        if (ultimaFecha && hoy > ultimaFecha) return ultimaFecha;
        return hoy;
    });

    return <time dateTime={fechaSeleccionada}>{fechaSeleccionada}</time>;
}
