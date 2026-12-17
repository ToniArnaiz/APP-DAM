/**
 * Suma el precio de los gastos sin modificar la lista original.
 * Función pura compartida entre la pantalla de gastos y el resumen del viaje.
 */
export function calcularTotalGastos(gastos = []) {
    return (gastos ?? []).reduce(
        (total, gasto) => total + Number(gasto.precio || 0),
        0,
    );
}
