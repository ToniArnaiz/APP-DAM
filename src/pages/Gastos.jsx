import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Gastos_Card from "../components/Gastos_Card.jsx";
import Gastos_Form from "../components/Gastos_Form.jsx";

const formatoPrecio = new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" });

export default function Gastos() {
    const { id } = useParams();
    const { state } = useLocation();
    const [gastos, setGastos] = useState(() => state?.gastos ?? []);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const totalGastado = gastos.reduce((total, gasto) => total + Number(gasto.precio || 0), 0);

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
            <header className="section-header">
                <Link className="back-link" to={`/viaje/${id}`} state={{ gastos, actividades: state?.actividades }} aria-label="Tornar al viatge"><span aria-hidden="true">‹</span></Link>
                <h1>{state?.destino ? `Despeses - ${state.destino}` : "Despeses"}</h1>
            </header>
            <main className="section-main">
                <button type="button" className="btn-add-travel" onClick={() => setIsFormOpen(true)}>
                    Nova despesa
                </button>
                <div className="expenses-total surface-card" aria-label="Total de despeses">
                    <span>Total gastat</span>
                    <strong>{formatoPrecio.format(totalGastado)}</strong>
                </div>
                <div className="section-scroll item-list" role="region" aria-label="Llista de despeses" tabIndex={0}>
                    {gastos.length ? gastos.map(gasto => (
                        <Gastos_Card key={gasto.id} gasto={gasto} eliminarGasto={eliminarGasto} />
                    )) : <p className="empty-state">Aquest viatge encara no té despeses.</p>}
                </div>
            </main>
            {isFormOpen && (
                <Gastos_Form agregarGasto={agregarGasto} cerrarFormulario={() => setIsFormOpen(false)} />
            )}
        </>
    );
}
