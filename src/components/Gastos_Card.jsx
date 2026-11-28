const formatoPrecio = new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" });

export default function Gastos_Card({ gasto }) {
    const { nombre, precio, tipo, descripcion } = gasto;

    return (
        <article>
            <h2>{nombre}</h2>
            {precio != null && <p>{formatoPrecio.format(precio)}</p>}
            {tipo && <p>{tipo}</p>}
            {descripcion && <p>{descripcion}</p>}
        </article>
    );
}
