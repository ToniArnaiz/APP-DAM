import formStyles from "./FormShared.module.css";
export default function Actividades_Form({ agregarActividad, cerrarFormulario }) {
    function enviarFormulario(event) {
        event.preventDefault();
        const datos = new FormData(event.currentTarget);
        const nombre = datos.get("nombre").trim();
        if (!nombre) return;

        const fecha = datos.get("fecha");
        agregarActividad({
            nombre,
            fecha,
            hora: `${fecha}T${datos.get("hora")}:00`,
            descripcion: datos.get("descripcion").trim(),
        });
    }

    return (
        <div className={formStyles["modal-backdrop"]}>
            <section className={formStyles["modal-card"]} role="dialog" aria-modal="true" aria-labelledby="form-actividad-title">
                <div className={formStyles["modal-heading"]}>
                    <h2 id="form-actividad-title">Nova activitat</h2>
                    <button type="button" className={formStyles["modal-close"]} onClick={cerrarFormulario} aria-label="Tancar formulari">×</button>
                </div>
                <form className={formStyles["form-add-viaje"]} onSubmit={enviarFormulario}>
                    <label className={formStyles["form-input"]}>
                        Nom
                        <input name="nombre" required />
                    </label>
                    <div className={formStyles["form-date-grid"]}>
                        <label className={formStyles["form-input"]}>
                            Data
                            <input name="fecha" type="date" required />
                        </label>
                        <label className={formStyles["form-input"]}>
                            Hora
                            <input name="hora" type="time" required />
                        </label>
                    </div>
                    <label className={formStyles["form-input"]}>
                        Descripció
                        <input name="descripcion" />
                    </label>
                    <div className={formStyles["modal-actions"]}>
                        <button type="button" className={[formStyles["btn"], formStyles["btn-cancel"]].join(" ")} onClick={cerrarFormulario}>Cancel·lar</button>
                        <button type="submit" className={[formStyles["btn"], formStyles["btn-create"]].join(" ")}>Afegir activitat</button>
                    </div>
                </form>
            </section>
        </div>
    );
}
