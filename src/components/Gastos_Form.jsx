import { tiposGasto } from "../data/tiposGasto.js";

export default function Gastos_Form({ simbolo, agregarGasto, cerrarFormulario }) {
    function enviarFormulario(event) {
        event.preventDefault();
        const datos = new FormData(event.currentTarget);
        const nombre = datos.get("nombre").trim();
        const tipo = datos.get("tipo");
        if (!nombre || !tiposGasto.some(opcion => opcion.valor === tipo)) return;

        agregarGasto({
            nombre,
            precio: Number(datos.get("precio")),
            tipo,
            descripcion: datos.get("descripcion").trim(),
        });
    }

    return (
        <div className="modal-backdrop">
            <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="form-gasto-title">
                <div className="modal-heading">
                    <h2 id="form-gasto-title">Nova despesa</h2>
                    <button type="button" className="modal-close" onClick={cerrarFormulario} aria-label="Tancar formulari">×</button>
                </div>
                <form className="form-add-viaje" onSubmit={enviarFormulario}>
                    <label className="form-input">Nom<input name="nombre" required /></label>
                    <label className="form-input">Import ({simbolo})<input name="precio" type="number" min="0" step="0.01" required /></label>
                    <label className="form-input">
                        Tipus
                        <select name="tipo" defaultValue="" required>
                            <option value="" disabled>Selecciona un tipus</option>
                            {tiposGasto.map(({ valor, etiqueta }) => (
                                <option key={valor} value={valor}>{etiqueta}</option>
                            ))}
                        </select>
                    </label>
                    <label className="form-input">Descripció<input name="descripcion" /></label>
                    <div className="modal-actions">
                        <button type="button" className="btn btn-cancel" onClick={cerrarFormulario}>Cancel·lar</button>
                        <button type="submit" className="btn btn-create">Afegir despesa</button>
                    </div>
                </form>
            </section>
        </div>
    );
}
