export default function Itinerario_Card({ hora, nombre }) {
    const horaVisible = hora?.split("T").at(-1)?.slice(0, 5);

    return (
        <article>
            {horaVisible && <time dateTime={horaVisible}>{horaVisible}</time>}
            <h2>{nombre}</h2>
        </article>
    );
}
