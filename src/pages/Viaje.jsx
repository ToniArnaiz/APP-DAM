import styles from "./Viaje.module.css";
import { useContext } from "react";
import { ViajeContext } from "../context/ViajeContext.js";
import usePerfil from "../hooks/usePerfil.js";

import Viaje_Header from "../components/Viaje_Header.jsx";
import Viaje_Button from "../components/Viaje_Button.jsx";
import Viaje_Resum from "../components/Viaje_Resum.jsx";

export function Viaje() {
    const { viaje, actividades, gastos } = useContext(ViajeContext);
    const { simbolo } = usePerfil();


    return (
        <>
            <Viaje_Header
                titulo={viaje.titulo ?? "Viatge"}
                fecha_inicio={viaje.fecha_inicio}
                fecha_final={viaje.fecha_final}
                destino={viaje.destino}
            />
            <main className={styles["trip-main"]}>
                <nav className={styles["trip-menu"]} aria-label="Seccions del viatge">
                    <Viaje_Button titulo="Activitats" url="actividades" />
                    <Viaje_Button titulo="Itinerari" url="itinerario" />
                    <Viaje_Button titulo="Despeses" url="gastos" simbolo={simbolo}/>
                </nav>
                <Viaje_Resum
                    simbolo={simbolo}
                    actividades={actividades}
                    gastos={gastos}
                    presupuesto={viaje.presupuesto}
                />
            </main>
        </>
    );
}
