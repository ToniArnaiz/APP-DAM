import { useEffect, useState } from "react";

const  formatoImporte = new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" });
const formatoFecha = new Intl.DateTimeFormat("ca-ES", { dateStyle: "medium", timeStyle: "short" });

export default function Viaje_Resum({ actividades, gastos, presupuesto }) {
    const [ahora, setAhora] = useState(() => Date.now());

    useEffect(() => {
        const intervalo = setInterval(() => setAhora(Date.now()), 60_000);
        return () => clearInterval(intervalo);
    }, []);

    let proximaActividad;
    let horaProxima = Infinity;

    for (const actividad of actividades ?? []) {
        if (!actividad.hora) continue;
        const hora = actividad.hora.includes("T")
            ? actividad.hora
            : `${actividad.fecha}T${actividad.hora}`;
        const inicio = Date.parse(hora);

        if (inicio >= ahora && inicio < horaProxima) {
            proximaActividad = actividad;
            horaProxima = inicio;
        }
    }

    const totalGastado = (gastos ?? []).reduce((total, gasto) => total + Number(gasto.precio || 0), 0);
    const limite = Number(presupuesto) || 0;

    return (
        <section className="trip-summary surface-card" aria-label="Resum del viatge">
            <h2>Resum del viatge</h2>
            <div className="trip-summary__upcoming">
                <h3>Pròxima activitat</h3>
                {proximaActividad ? (
                    <p>
                        {proximaActividad.nombre}{" · "}
                        <time dateTime={new Date(horaProxima).toISOString()}>{formatoFecha.format(horaProxima)}</time>
                    </p>
                ) : <p>No hi ha cap activitat pendent.</p>}
            </div>
            <div className="trip-summary__budget">
                <h3>Despeses i pressupost</h3>
                <p><strong>{formatoImporte.format(totalGastado)}</strong> de {formatoImporte.format(limite)}</p>
                <progress value={Math.max(0, totalGastado)} max={Math.max(1, limite)} aria-label="Pressupost gastat" />
            </div>
        </section>
    );
}
