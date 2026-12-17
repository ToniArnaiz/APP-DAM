import pageStyles from "./PageShared.module.css";
import sharedStyles from "../components/Shared.module.css";
import styles from "./Gastos.module.css";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ViajeContext } from "../context/ViajeContext.js";
import { formatearImporte } from "../utils/formatearImporte.js";
import { calcularTotalGastos } from "../utils/calcularTotalGastos.js";
import usePerfil from "../hooks/usePerfil.js";
import Gastos_Card from "../components/Gastos_Card.jsx";
import Gastos_Form from "../components/Gastos_Form.jsx";

export default function Gastos() {
    const { viaje, gastos, setGastos } = useContext(ViajeContext);
    const { simbolo } = usePerfil();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const totalGastado = calcularTotalGastos(gastos);

    function agregarGasto(gasto) {
        setGastos(lista => {
            const ultimoId = lista.reduce((maximo, item) => Math.max(maximo, Number(item.id) || 0), 0);
            return [...lista, { ...gasto, id: ultimoId + 1 }];
        });
        setIsFormOpen(false);
    }

    function eliminarGasto(gastoId) {
        setGastos(lista => lista.filter(gasto => gasto.id !== gastoId));
    }

    return (
        <>
            <header className={pageStyles["section-header"]}>
                <Link className={sharedStyles["back-link"]} to=".." aria-label="Tornar al viatge"><span aria-hidden="true">‹</span></Link>
                <h1>{viaje.destino ? `Despeses - ${viaje.destino}` : "Despeses"}</h1>
            </header>
            <main className={pageStyles["section-main"]}>
                <button type="button" className={sharedStyles["btn-add-travel"]} onClick={() => setIsFormOpen(true)}>
                    Nova despesa
                </button>
                <div className={[styles["expenses-total"], sharedStyles["surface-card"]].join(" ")} aria-label="Total de despeses">
                    <span>Total gastat</span>
                    <strong>{formatearImporte(totalGastado, simbolo)}</strong>
                </div>
                <div className={[pageStyles["section-scroll"], pageStyles["item-list"]].join(" ")} role="region" aria-label="Llista de despeses" tabIndex={0}>
                    {gastos.length ? gastos.map(gasto => (
                        <Gastos_Card simbolo={simbolo} key={gasto.id} gasto={gasto} eliminarGasto={eliminarGasto} />
                    )) : <p className={pageStyles["empty-state"]}>Aquest viatge encara no té despeses.</p>}
                </div>
            </main>
            {isFormOpen && (
                <Gastos_Form simbolo={simbolo} agregarGasto={agregarGasto} cerrarFormulario={() => setIsFormOpen(false)} />
            )}
        </>
    );
}
