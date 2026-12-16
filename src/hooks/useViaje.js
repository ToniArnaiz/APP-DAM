import { useEffect, useState } from "react";
import { fetch_viaje_by_id } from "../utils/api_fetch.js";

export function useViaje(id) {
    const [viaje, setViaje] = useState(null);
    const [actividades, setActividades] = useState([]);
    const [gastos, setGastos] = useState([]);
    const [intento, setIntento] = useState(0);
    const [ultimaRespuesta, setUltimaRespuesta] = useState(null);

    // Oculta los datos anteriores al cambiar de viaje o reintentar.
    const cargando = ultimaRespuesta?.id !== id || ultimaRespuesta?.intento !== intento;

    useEffect(() => {
        let activo = true;

        async function cargarViaje() {
            try {
                const resultado = await fetch_viaje_by_id(id);
                if (!activo) return;

                setViaje(resultado);
                setActividades(resultado?.actividades ?? []);
                setGastos(resultado?.gastos ?? []);
                setUltimaRespuesta({ id, intento, error: false });
            } catch (error) {
                if (!activo) return;

                // La función actual de la API incluye el código HTTP en el mensaje.
                const noEncontrado = error.message === "La API respondió 404";
                setViaje(null);
                setActividades([]);
                setGastos([]);
                setUltimaRespuesta({ id, intento, error: !noEncontrado });
            }
        }

        cargarViaje();

        return () => {
            activo = false;
        };
    }, [id, intento]);

    function reintentar() {
        setIntento(anterior => anterior + 1);
    }

    return {
        viaje,
        actividades,
        setActividades,
        gastos,
        setGastos,
        cargando,
        error: !cargando && ultimaRespuesta.error,
        reintentar
    };
}
