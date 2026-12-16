import usePerfil from "../hooks/usePerfil.js";
import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Actividades_Card from "../components/Actividades_Card.jsx";
import Actividades_Form from "../components/Actividades_Form.jsx";

export default function Actividades() {
    const { simbolo } = usePerfil();
    const { id } = useParams();
    const { state } = useLocation();
    const [actividades, setActividades] = useState(() => state?.actividades);
    const [is_form_open, setIsFormOpen] = useState(false);

    function agregarActividad(actividad) {
        setActividades(lista => {
            const actuales = lista ?? [];
            const ultimoId = actuales.reduce((maximo, item) => Math.max(maximo, Number(item.id) || 0), 0);
            return [...actuales, { ...actividad, id: ultimoId + 1 }];
        });
        setIsFormOpen(false);
    }

    function eliminarActividad(actividadId) {
        setActividades(lista => lista.filter(actividad => actividad.id !== actividadId));
    }

    return (
        <>
            <header className="section-header">
                <Link className="back-link" to={`/viaje/${id}`} state={{ actividades }} aria-label="Tornar al viatge"><span aria-hidden="true">‹</span></Link>
                <h1>{state?.destino ? `Activitats - ${state.destino}` : "Activitats"}</h1>
            </header>
            <main className="section-main">
                <button type="button" className="btn-add-travel" onClick={() => setIsFormOpen(true)}>
                    Nova activitat
                </button>
                <div className="section-scroll item-list" role="region" aria-label="Llista d'activitats" tabIndex={0}>
                    {actividades?.length ? actividades.map(actividad => (
                        <Actividades_Card
                            simbolo={simbolo}
                            key={actividad.id}
                            actividad={actividad}
                            eliminarActividad={eliminarActividad}
                        />
                    )) : <p className="empty-state">Aquest viatge encara no té activitats.</p>}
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
