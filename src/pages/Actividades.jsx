import pageStyles from "./PageShared.module.css";
import sharedStyles from "../components/Shared.module.css";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ViajeContext } from "../context/ViajeContext.js";
import usePerfil from "../hooks/usePerfil.js";
import Actividades_Card from "../components/Actividades_Card.jsx";
import Actividades_Form from "../components/Actividades_Form.jsx";

export default function Actividades() {
    const { viaje, actividades, setActividades } = useContext(ViajeContext);
    const { simbolo } = usePerfil();
    const [is_form_open, setIsFormOpen] = useState(false);

    function agregarActividad(actividad) {
        setActividades(lista => {
            const ultimoId = lista.reduce((maximo, item) => Math.max(maximo, Number(item.id) || 0), 0);
            return [...lista, { ...actividad, id: ultimoId + 1 }];
        });
        setIsFormOpen(false);
    }

    function eliminarActividad(actividadId) {
        setActividades(lista => lista.filter(actividad => actividad.id !== actividadId));
    }

    return (
        <>
            <header className={pageStyles[pageStyles["section-header"]]}>
                <Link className={sharedStyles[sharedStyles["back-link"]]} to=".." aria-label="Tornar al viatge"><span aria-hidden="true">‹</span></Link>
                <h1>{viaje.destino ? `Activitats - ${viaje.destino}` : "Activitats"}</h1>
            </header>
            <main className={pageStyles[pageStyles["section-main"]]}>
                <button type="button" className={sharedStyles[sharedStyles["btn-add-travel"]]} onClick={() => setIsFormOpen(true)}>
                    Nova activitat
                </button>
                <div className={[pageStyles[pageStyles["section-scroll"]], pageStyles[pageStyles["item-list"]]].join(" ")} role="region" aria-label="Llista d'activitats" tabIndex={0}>
                    {actividades.length ? actividades.map(actividad => (
                        <Actividades_Card
                            simbolo={simbolo}
                            key={actividad.id}
                            actividad={actividad}
                            eliminarActividad={eliminarActividad}
                        />
                    )) : <p className={pageStyles[pageStyles["empty-state"]]}>Aquest viatge encara no té activitats.</p>}
                </div>
            </main>
            {is_form_open && (
                <Actividades_Form
                    agregarActividad={agregarActividad}
                    cerrarFormulario={() => setIsFormOpen(false)}
                />
            )}
        </>
    );
}
