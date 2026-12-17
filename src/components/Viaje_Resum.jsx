import sharedStyles from "./Shared.module.css";
import styles from "./Viaje_Resum.module.css";
import { formatearImporte } from "../utils/formatearImporte.js";
import { calcularTotalGastos } from "../utils/calcularTotalGastos.js";
import { useEffect, useState } from "react";

const formatoFecha = new Intl.DateTimeFormat("ca-ES", { dateStyle: "medium", timeStyle: "short" });

export default function Viaje_Resum({ simbolo, actividades, gastos, presupuesto }) {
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

    const totalGastado = calcularTotalGastos(gastos);
    const limite = Number(presupuesto) || 0;

    return (
        <section className={[styles["trip-summary"], sharedStyles["surface-card"]].join(" ")} aria-label="Resum del viatge">
            <h2>Resum del viatge</h2>
            <div className={styles["trip-summary__upcoming"]}>
                <h3>Pròxima activitat</h3>
                {proximaActividad ? (
                    <p>
                        {proximaActividad.nombre}{" · "}
                        <time dateTime={new Date(horaProxima).toISOString()}>{formatoFecha.format(horaProxima)}</time>
                    </p>
                ) : <p>No hi ha cap activitat pendent.</p>}
            </div>
            <div className={styles["trip-summary__budget"]}>
                <h3>Despeses i pressupost</h3>
                <p><strong>{formatearImporte(totalGastado, simbolo)}</strong> de {formatearImporte(limite, simbolo)}</p>
                <progress value={Math.max(0, totalGastado)} max={Math.max(1, limite)} aria-label="Pressupost gastat" />
            </div>
        </section>
    );
}
