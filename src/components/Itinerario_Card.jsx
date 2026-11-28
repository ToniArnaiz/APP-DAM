export default function Itinerario_Card({ hora, nombre, onClick }) {
    const horaVisible = hora?.split("T").at(-1)?.slice(0, 5);

    return (
        <article>
            <button type="button" onClick={onClick} aria-haspopup="dialog">
                {horaVisible && <time dateTime={horaVisible}>{horaVisible}{" · "}</time>}
                <span>{nombre}</span>
            </button>
        </article>
    );
}
