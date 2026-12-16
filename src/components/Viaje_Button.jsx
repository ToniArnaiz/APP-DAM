import styles from "./Viaje_Button.module.css";
import { Link } from "react-router-dom";

export default function Viaje_Button({ simbolo,titulo, url }) {
    return (
        <Link className={styles["trip-menu__link"]} to={url}>
            <span className={[styles["trip-menu__icon"], url === "gastos" ? styles["trip-menu__icon--gastos"] : ""].filter(Boolean).join(" ")} aria-hidden="true">
                {url === "itinerario" ? "⌖" : url === "gastos" ? simbolo : "☆"}
            </span>
            <span>{titulo}</span>
            <span className={styles["trip-menu__chevron"]} aria-hidden="true">›</span>
        </Link>
    );
}
