import sharedStyles from "./Shared.module.css";
import styles from "./Viaje_Header.module.css";
import { Link } from "react-router-dom";
import { rango_fechas } from "../utils/rango_fechas.js";

export default function Viaje_Header({ titulo, fecha_inicio, fecha_final, destino }) {
    return (
        <header className={styles["trip-hero"]} data-destination={destino ?? ""}>
            <Link to="/" className={[sharedStyles["back-link"], sharedStyles["back-link--on-image"]].join(" ")} aria-label="Tornar a l'inici">
                <span aria-hidden="true">‹</span>
            </Link>
            <div className={styles["trip-hero__content"]}>
                <p className={styles["trip-hero__eyebrow"]}>EL TEU VIATGE</p>
                <h1>{titulo}</h1>
                {fecha_inicio && fecha_final && <p className={styles["trip-hero__dates"]}>{rango_fechas({ fecha_inicio, fecha_final })}</p>}
            </div>
        </header>
    );
}
