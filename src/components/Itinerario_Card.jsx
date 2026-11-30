export default function Itinerario_Card({ hora, nombre, onClick }) {
    const horaVisible = hora?.split("T").at(-1)?.slice(0, 5);

    return (
        <article className="timeline-entry">
            <button className="timeline-entry__button" type="button" onClick={onClick} aria-haspopup="dialog">
                {horaVisible && <time className="timeline-entry__time" dateTime={horaVisible}>{horaVisible}</time>}
                <span className="timeline-entry__marker" aria-hidden="true" />
                <span className="timeline-entry__name">{nombre}</span>
                <span className="timeline-entry__chevron" aria-hidden="true">›</span>
            </button>
        </article>
    );
}
