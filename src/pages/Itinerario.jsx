import pageStyles from "./PageShared.module.css";
import sharedStyles from "../components/Shared.module.css";
import styles from "./Itinerario.module.css";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ViajeContext } from "../context/ViajeContext.js";
import usePerfil from "../hooks/usePerfil.js";
import Itinerario_Card from "../components/Itinerario_Card.jsx";
import Itinerario_Chip from "../components/Itinerario_Chip.jsx";
import Itinerario_Ficha from "../components/Itinerario_Ficha.jsx";

export default function Itinerario() {
    const { viaje, actividades } = useContext(ViajeContext);
    const { simbolo } = usePerfil();
    const fechasUnicas = [...new Set(
        actividades.map(actividad => actividad.fecha?.slice(0, 10)).filter(Boolean),
    )].sort();
    const [fechaSeleccionada, setFechaSeleccionada] = useState(() => {
        const hoy = new Date().toLocaleDateString("sv-SE");
        const primeraFecha = fechasUnicas[0];
        const ultimaFecha = fechasUnicas.at(-1);

        if (primeraFecha && hoy < primeraFecha) return primeraFecha;
        if (ultimaFecha && hoy > ultimaFecha) return ultimaFecha;
        return hoy;
    });
    const actividadesDelDia = actividades.filter(
        actividad => actividad.fecha?.slice(0, 10) === fechaSeleccionada,
    );
    const [isFichaOpen, setIsFichaOpen] = useState(false);
    const [actividadSeleccionada, setActividadSeleccionada] = useState(null);

    function abrirFicha(actividadId) {
        const actividad = actividadesDelDia.find(item => item.id === actividadId);
        if (!actividad) return;

        setActividadSeleccionada(actividad);
        setIsFichaOpen(true);
    }

    return (
        <>
            <header className={pageStyles["section-header"]}>
                <Link className={sharedStyles["back-link"]} to=".." aria-label="Tornar al viatge"><span aria-hidden="true">‹</span></Link>
                <h1>{viaje.destino ? `Itinerari - ${viaje.destino}` : "Itinerari"}</h1>
            </header>
            <main className={pageStyles["section-main"]}>
                <div className={styles["day-strip"]} role="group" aria-label="Dies del viatge">
                    {fechasUnicas.map((fecha, indice) => (
                        <Itinerario_Chip
                            key={fecha}
                            fecha={fecha}
                            setFechaSeleccionada={setFechaSeleccionada}
                            diaViaje={indice + 1}
                            seleccionado={fecha === fechaSeleccionada}
                        />
                    ))}
                </div>
                <div className={[pageStyles["section-scroll"], styles["timeline"]].join(" ")} role="region" aria-label="Activitats del dia" tabIndex={0}>
                    {actividadesDelDia.length ? actividadesDelDia.map(actividad => (
                        <Itinerario_Card
                            key={actividad.id}
                            hora={actividad.hora}
                            nombre={actividad.nombre}
                            onClick={() => abrirFicha(actividad.id)}
                        />
                    )) : <p className={pageStyles["empty-state"]}>No hi ha activitats programades per a aquest dia.</p>}
                </div>
            </main>
            {isFichaOpen && actividadSeleccionada && (
                <Itinerario_Ficha
                    simbolo={simbolo}
                    actividad={actividadSeleccionada}
                    cerrarFicha={() => setIsFichaOpen(false)}
                />
            )}
        </>
    );
}
