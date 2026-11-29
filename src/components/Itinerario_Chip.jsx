import { meses } from "../data/meses.js";

export default function Itinerario_Chip({ fecha, setFechaSeleccionada, diaViaje, seleccionado }) {
    const [, mes, dia] = fecha.split("-");

    return (
        <button type="button" aria-pressed={seleccionado} onClick={() => setFechaSeleccionada(fecha)}>
            <span>Día {diaViaje}</span>
            <br />
            <time dateTime={fecha}>{Number(dia)} {meses[Number(mes) - 1]}</time>
        </button>
    );
}
