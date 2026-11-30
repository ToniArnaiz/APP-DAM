const formatoPrecio = new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" });

export default function Actividades_Card({ actividad, eliminarActividad }) {
    const { id, nombre, fecha, hora, descripcion, precio } = actividad;
    const horaVisible = hora?.split("T").at(-1)?.slice(0, 5);

    return (
        <article className="activity-card surface-card">
            <h2 className="activity-card__title">{nombre}</h2>
            {(fecha || horaVisible) && (
                <p className="activity-card__meta">
                    {fecha && <time dateTime={fecha}>{fecha}</time>}
                    {fecha && horaVisible && " · "}
                    {horaVisible && <time dateTime={horaVisible}>{horaVisible}</time>}
                </p>
            )}
            {descripcion && <p className="activity-card__description">{descripcion}</p>}
            {precio != null && <p className="activity-card__price">{formatoPrecio.format(precio)}</p>}
            <button className="item-delete" type="button" onClick={() => eliminarActividad(id)} aria-label={`Eliminar ${nombre}`}>
                Eliminar
            </button>
        </article>
    );
}
