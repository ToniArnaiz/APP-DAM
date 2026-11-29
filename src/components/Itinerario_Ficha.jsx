const formatoPrecio = new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" });

export default function Itinerario_Ficha({ actividad, cerrarFicha }) {
    const { nombre, fecha, hora, descripcion, precio } = actividad;
    const horaVisible = hora?.split("T").at(-1)?.slice(0, 5);

    return (
        <div className="modal-backdrop">
            <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="ficha-actividad-titulo">
                <div className="modal-heading">
                    <h2 id="ficha-actividad-titulo">{nombre}</h2>
                    <button type="button" className="modal-close" onClick={cerrarFicha} aria-label="Tancar fitxa">×</button>
                </div>
                {fecha && <p>Data <time dateTime={fecha}>{fecha}</time></p>}
                {horaVisible && <p>Hora <time dateTime={horaVisible}>{horaVisible}</time></p>}
                {descripcion && <p>{descripcion}</p>}
                {precio != null && <p>Preu {formatoPrecio.format(precio)}</p>}
            </section>
        </div>
    );
}
