import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Gastos_Card from "../components/Gastos_Card.jsx";

export default function Gastos() {
    const { id } = useParams();
    const { state } = useLocation();
    const [gastos, setGastos] = useState(() => state?.gastos ?? []);

    // eslint-disable-next-line no-unused-vars -- Se conectará al formulario de gastos.
    function agregarGasto(gasto) {
        setGastos(lista => {
            const ultimoId = lista.reduce((maximo, item) => Math.max(maximo, Number(item.id) || 0), 0);
            return [...lista, { ...gasto, id: ultimoId + 1 }];
        });
    }
    // eslint-disable-next-line no-unused-vars -- Se conectará al control de eliminación.
    function eliminarGasto(gastoId) {
        setGastos(lista => lista.filter(gasto => gasto.id !== gastoId));
    }

    return (
        <>
            <header>
                <Link to={`/viaje/${id}`} state={{ gastos }}>Tornar al viatge</Link>
                <h1>{state?.destino ? `Gastos - ${state.destino}` : "Gastos"}</h1>
            </header>
            <main>
                {gastos.map(gasto => <Gastos_Card key={gasto.id} gasto={gasto} />)}
            </main>
        </>
    );
}
