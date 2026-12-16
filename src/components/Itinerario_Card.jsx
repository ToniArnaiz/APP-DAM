import styles from "./Itinerario_Card.module.css";
export default function Itinerario_Card({ hora, nombre, onClick }) {
    const horaVisible = hora?.split("T").at(-1)?.slice(0, 5);

    return (
        <article className={styles["timeline-entry"]}>
            <button className={styles["timeline-entry__button"]} type="button" onClick={onClick} aria-haspopup="dialog">
                {horaVisible && <time className={styles["timeline-entry__time"]} dateTime={horaVisible}>{horaVisible}</time>}
                <span className={styles["timeline-entry__marker"]} aria-hidden="true" />
                <span className={styles["timeline-entry__name"]}>{nombre}</span>
                <span className={styles["timeline-entry__chevron"]} aria-hidden="true">›</span>
            </button>
        </article>
    );
}
