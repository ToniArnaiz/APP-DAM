import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Gastos_Card from "../components/Gastos_Card.jsx";
import Gastos_Form from "../components/Gastos_Form.jsx";

export default function Gastos() {
    const { id } = useParams();
    const { state } = useLocation();
    const [gastos, setGastos] = useState(() => state?.gastos ?? []);
    const [isFormOpen, setIsFormOpen] = useState(false);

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
            <header>
                <Link to={`/viaje/${id}`} state={{ gastos, actividades: state?.actividades }}>Tornar al viatge</Link>
                <h1>{state?.destino ? `Gastos - ${state.destino}` : "Gastos"}</h1>
            </header>
            <main>
                <button type="button" className="btn-add-travel" onClick={() => setIsFormOpen(true)}>
                    Nova despesa
                </button>
                {gastos.map(gasto => (
                    <Gastos_Card key={gasto.id} gasto={gasto} eliminarGasto={eliminarGasto} />
                ))}
            </main>
            {isFormOpen && (
                <Gastos_Form agregarGasto={agregarGasto} cerrarFormulario={() => setIsFormOpen(false)} />
            )}
        </>
    );
}
