import formStyles from "./FormShared.module.css";
import styles from "./Itinerario_Ficha.module.css";
import { formatearImporte } from "../utils/formatearImporte.js";
export default function Itinerario_Ficha({ simbolo, actividad, cerrarFicha }) {
    const { nombre, fecha, hora, descripcion, precio } = actividad;
    const horaVisible = hora?.split("T").at(-1)?.slice(0, 5);

    return (
        <div className={formStyles["modal-backdrop"]}>
            <section className={formStyles["modal-card"]} role="dialog" aria-modal="true" aria-labelledby="ficha-actividad-titulo">
                <div className={formStyles["modal-heading"]}>
                    <h2 id="ficha-actividad-titulo">{nombre}</h2>
                    <button type="button" className={formStyles["modal-close"]} onClick={cerrarFicha} aria-label="Tancar fitxa">×</button>
                </div>
                {fecha && <p className={styles["detail-meta"]}>Data <time dateTime={fecha}>{fecha}</time></p>}
                {horaVisible && <p className={styles["detail-meta"]}>Hora <time dateTime={horaVisible}>{horaVisible}</time></p>}
                {descripcion && <p className={styles["detail-description"]}>{descripcion}</p>}
                {precio != null && <p className={styles["detail-meta"]}>Preu {formatearImporte(precio, simbolo)}</p>}
            </section>
        </div>
    );
}
