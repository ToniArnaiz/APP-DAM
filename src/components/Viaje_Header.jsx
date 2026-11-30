import { Link } from "react-router-dom";
import { rango_fechas } from "../utils/rango_fechas.js";

export default function Viaje_Header({ titulo, fecha_inicio, fecha_final, destino }) {
    return (
        <header className="trip-hero" data-destination={destino ?? ""}>
            <Link to="/" className="back-link back-link--on-image" aria-label="Tornar a l'inici">
                <span aria-hidden="true">‹</span>
            </Link>
            <div className="trip-hero__content">
                <p className="trip-hero__eyebrow">EL TEU VIATGE</p>
                <h1>{titulo}</h1>
                {fecha_inicio && fecha_final && <p className="trip-hero__dates">{rango_fechas({ fecha_inicio, fecha_final })}</p>}
            </div>
        </header>
    );
}
