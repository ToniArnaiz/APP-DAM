import { useState } from "react";
import { useLocation } from "react-router-dom";
import Itinerario_Chip from "../components/Itinerario_Chip.jsx";

export default function Itinerario() {
    const { state } = useLocation();
    const actividades = state?.actividades ?? [];
    const fechasUnicas = [...new Set(
        actividades.map(actividad => actividad.fecha?.slice(0, 10)).filter(Boolean),
    )].sort();
    const [fechaSeleccionada, setFechaSeleccionada] = useState(() => {
        const hoy = new Date().toLocaleDateString("sv-SE");
        const primeraFecha = fechasUnicas[0];
        const ultimaFecha = fechasUnicas.at(-1);

        if (primeraFecha && hoy < primeraFecha) return primeraFecha;
        if (ultimaFecha && hoy > ultimaFecha) return ultimaFecha;
        return hoy;
    });

    return (
        <div>
            {fechasUnicas.map((fecha, indice) => (
                <Itinerario_Chip
                    key={fecha}
                    fecha={fecha}
                    setFechaSeleccionada={setFechaSeleccionada}
                    diaViaje={indice + 1}
                    seleccionado={fecha === fechaSeleccionada}
                />
            ))}
        </div>
    );
}
