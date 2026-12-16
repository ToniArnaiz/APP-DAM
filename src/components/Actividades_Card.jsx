import sharedStyles from "./Shared.module.css";
import styles from "./Actividades_Card.module.css";
import { formatearImporte } from "../utils/formatearImporte.js";
export default function Actividades_Card({ simbolo, actividad, eliminarActividad }) {
    const { id, nombre, fecha, hora, descripcion, precio } = actividad;
    const horaVisible = hora?.split("T").at(-1)?.slice(0, 5);

    return (
        <article className={[styles["activity-card"], sharedStyles["surface-card"]].join(" ")}>
            <h2 className={styles["activity-card__title"]}>{nombre}</h2>
            {(fecha || horaVisible) && (
                <p className={styles["activity-card__meta"]}>
                    {fecha && <time dateTime={fecha}>{fecha}</time>}
                    {fecha && horaVisible && " · "}
                    {horaVisible && <time dateTime={horaVisible}>{horaVisible}</time>}
                </p>
            )}
            {descripcion && <p className={styles["activity-card__description"]}>{descripcion}</p>}
            {precio != null && <p className={styles["activity-card__price"]}>{formatearImporte(precio, simbolo)}</p>}
            <button className={sharedStyles["item-delete"]} type="button" onClick={() => eliminarActividad(id)} aria-label={`Eliminar ${nombre}`}>
                Eliminar
            </button>
        </article>
    );
}
