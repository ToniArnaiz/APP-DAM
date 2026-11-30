import { tiposGasto } from "../data/tiposGasto.js";

const formatoPrecio = new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" });

export default function Gastos_Card({ gasto, eliminarGasto }) {
    const { id, nombre, precio, tipo, descripcion } = gasto;
    const categoriaVisible = tiposGasto.find(opcion => opcion.valor === tipo)?.etiqueta ?? tipo;

    return (
        <article className="expense-card surface-card" data-category={tipo ?? ""}>
            <h2 className="expense-card__title">{nombre}</h2>
            {precio != null && <p className="expense-card__amount">− {formatoPrecio.format(precio)}</p>}
            {tipo && <p className="expense-card__category">{categoriaVisible}</p>}
            {descripcion && <p className="expense-card__description">{descripcion}</p>}
            <button className="item-delete" type="button" onClick={() => eliminarGasto(id)} aria-label={`Eliminar ${nombre}`}>
                Eliminar
            </button>
        </article>
    );
}
