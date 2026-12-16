import sharedStyles from "./Shared.module.css";
import styles from "./Gastos_Card.module.css";
import { formatearImporte } from "../utils/formatearImporte.js";
import { tiposGasto } from "../data/tiposGasto.js";

export default function Gastos_Card({ simbolo, gasto, eliminarGasto }) {
    const { id, nombre, precio, tipo, descripcion } = gasto;
    const categoriaVisible = tiposGasto.find(opcion => opcion.valor === tipo)?.etiqueta ?? tipo;

    return (
        <article className={[styles["expense-card"], sharedStyles["surface-card"]].join(" ")} data-category={tipo ?? ""}>
            <h2 className={styles["expense-card__title"]}>{nombre}</h2>
            {precio != null && <p className={styles["expense-card__amount"]}>− {formatearImporte(precio, simbolo)}</p>}
            {tipo && <p className={styles["expense-card__category"]}>{categoriaVisible}</p>}
            {descripcion && <p className={styles["expense-card__description"]}>{descripcion}</p>}
            <button className={sharedStyles["item-delete"]} type="button" onClick={() => eliminarGasto(id)} aria-label={`Eliminar ${nombre}`}>
                Eliminar
            </button>
        </article>
    );
}
