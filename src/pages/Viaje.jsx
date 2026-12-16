import usePerfil from "../hooks/usePerfil.js";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Viaje_Header from "../components/Viaje_Header.jsx";
import Viaje_Button from "../components/Viaje_Button.jsx";
import Viaje_Resum from "../components/Viaje_Resum.jsx";
import { fetch_viaje_by_id } from "../utils/api_fetch.js";

export function Viaje() {
    const { simbolo } = usePerfil();
    const { id } = useParams();
    const { state } = useLocation();
    const [viaje, setViaje] = useState();
    const actividades = state?.actividades ?? viaje?.actividades ?? [];
    const gastos = state?.gastos ?? viaje?.gastos ?? [];

    useEffect(() => {
        let activo = true;

        fetch_viaje_by_id(id).then(
            resultado => {
                if (activo) setViaje(resultado);
            },
            () => {
                if (activo) setViaje(null);
            },
        );

        return () => {
            activo = false;
        };
    }, [id]);

    return (
        <>
            <Viaje_Header
                titulo={viaje?.titulo ?? "Viatge"}
                fecha_inicio={viaje?.fecha_inicio}
                fecha_final={viaje?.fecha_final}
                destino={viaje?.destino}
            />
            <main className="trip-main">
                {viaje === undefined && <p className="status-message">Carregant el viatge…</p>}
                {viaje === null && <p className="status-message status-message--error">No s'ha pogut carregar el viatge.</p>}
                {viaje && (
                    <>
                        <nav className="trip-menu" aria-label="Seccions del viatge">
                            <Viaje_Button
                                titulo="Activitats"
                                url="actividades"
                                state={{ actividades, destino: viaje.destino }}
                            />
                            <Viaje_Button titulo="Itinerari" url="itinerario" state={{ actividades, destino: viaje.destino }} />
                            <Viaje_Button
                                titulo="Despeses"
                                url="gastos"
                                simbolo={simbolo}
                                state={{ gastos, actividades, destino: viaje.destino }}
                            />
                        </nav>
                        <Viaje_Resum
                            simbolo={simbolo}
                            actividades={actividades}
                            gastos={gastos}
                            presupuesto={viaje.presupuesto}
                        />
                    </>
                )}
            </main>
        </>
    );
}
