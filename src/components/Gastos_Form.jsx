import formStyles from "./FormShared.module.css";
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
        <div className={formStyles["modal-backdrop"]}>
            <section className={formStyles["modal-card"]} role="dialog" aria-modal="true" aria-labelledby="form-gasto-title">
                <div className={formStyles["modal-heading"]}>
                    <h2 id="form-gasto-title">Nova despesa</h2>
                    <button type="button" className={formStyles["modal-close"]} onClick={cerrarFormulario} aria-label="Tancar formulari">×</button>
                </div>
                <form className={formStyles["form-add-viaje"]} onSubmit={enviarFormulario}>
                    <label className={formStyles["form-input"]}>Nom<input name="nombre" required /></label>
                    <label className={formStyles["form-input"]}>Import ({simbolo})<input name="precio" type="number" min="0" step="0.01" required /></label>
                    <label className={formStyles["form-input"]}>
                        Tipus
                        <select name="tipo" defaultValue="" required>
                            <option value="" disabled>Selecciona un tipus</option>
                            {tiposGasto.map(({ valor, etiqueta }) => (
                                <option key={valor} value={valor}>{etiqueta}</option>
                            ))}
                        </select>
                    </label>
                    <label className={formStyles["form-input"]}>Descripció<input name="descripcion" /></label>
                    <div className={formStyles["modal-actions"]}>
                        <button type="button" className={[formStyles["btn"], formStyles["btn-cancel"]].join(" ")} onClick={cerrarFormulario}>Cancel·lar</button>
                        <button type="submit" className={[formStyles["btn"], formStyles["btn-create"]].join(" ")}>Afegir despesa</button>
                    </div>
                </form>
            </section>
        </div>
    );
}
