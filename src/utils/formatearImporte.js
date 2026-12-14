const formato = new Intl.NumberFormat("ca-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export function formatearImporte(importe, simbolo) {
    return formato.format(importe) + "\u00a0" + simbolo;
}
