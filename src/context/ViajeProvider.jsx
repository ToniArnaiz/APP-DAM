import { Outlet, useParams } from "react-router-dom";
import { useViaje } from "../hooks/useViaje.js";
import { ViajeContext } from "./ViajeContext.js";

export default function ViajeProvider() {
    const { id } = useParams();
    const {
        viaje,
        actividades,
        setActividades,
        gastos,
        setGastos,
        cargando,
        error,
        reintentar
    } = useViaje(id);

    if (cargando) {
        return <p className="status-message">Carregant el viatge...</p>;
    }

    if (error) {
        return (
            <div className="status-message status-message--error">
                <p>No s'ha pogut carregar el viatge.</p>
                <button type="button" className="primary-button" onClick={reintentar}>
                    Tornar-ho a provar
                </button>
            </div>
        );
    }

    if (!viaje) {
        return <p className="status-message">Viatge no trobat.</p>;
    }

    return (
        <ViajeContext.Provider value={{ viaje, actividades, setActividades, gastos, setGastos }}>
            <Outlet />
        </ViajeContext.Provider>
    );
}
