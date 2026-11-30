import { Link } from "react-router-dom";

export default function Viaje_Button({ titulo, url, state }) {
    return (
        <Link className="trip-menu__link" to={url} state={state}>
            <span className={`trip-menu__icon trip-menu__icon--${url}`} aria-hidden="true">
                {url === "itinerario" ? "⌖" : url === "gastos" ? "€" : "☆"}
            </span>
            <span>{titulo}</span>
            <span className="trip-menu__chevron" aria-hidden="true">›</span>
        </Link>
    );
}
