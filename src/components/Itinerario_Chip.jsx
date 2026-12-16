import styles from "./Itinerario_Chip.module.css";
import { meses } from "../data/meses.js";

export default function Itinerario_Chip({ fecha, setFechaSeleccionada, diaViaje, seleccionado }) {
    const [, mes, dia] = fecha.split("-");

    return (
        <button className={styles["day-chip"]} type="button" aria-pressed={seleccionado} onClick={() => setFechaSeleccionada(fecha)}>
            <span>Dia {diaViaje}</span>
            <time dateTime={fecha}>{Number(dia)} {meses[Number(mes) - 1]}</time>
        </button>
    );
}
