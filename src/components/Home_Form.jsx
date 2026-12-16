import formStyles from "./FormShared.module.css";
import { useState } from "react";

function Home_Form({ simbolo, add_viaje, setIsViaje_FormOpen }) {
    const [viaje, setViaje] = useState({
        id: -1,
        destino: "",
        titulo: "",
        presupuesto: 0,
        fecha_inicio: "",
        fecha_final: "",
    });

    return (
        <div className={formStyles["modal-backdrop"]}>
            <section className={formStyles["modal-card"]} role="dialog" aria-modal="true" aria-labelledby="form-travel-title">
                <div className={formStyles["modal-heading"]}>
                    <div>
                        <p className={formStyles["modal-eyebrow"]}>PLANIFICA EL TEU VIATGE</p>
                        <h2 id="form-travel-title">Nou viatge</h2>
                    </div>
                    <button
                        type="button"
                        className={formStyles["modal-close"]}
                        onClick={() => setIsViaje_FormOpen(false)}
                        aria-label="Tancar formulari"
                    >×</button>
                </div>
                <form className={formStyles["form-add-viaje"]} onSubmit={(event) => event.preventDefault()}>
                    <label className={[formStyles["form-input"], "input-destino"].join(" ")}>
                        Destinació
                        <input
                            value={viaje.destino}
                            onChange={e => setViaje({ ...viaje, destino: e.target.value })}
                            placeholder="P. ex. Japó"
                        />
                    </label>
                    <label className={[formStyles["form-input"], "input-titulo"].join(" ")}>
                        Títol del viatge
                        <input
                            value={viaje.titulo}
                            onChange={e => setViaje({ ...viaje, titulo: e.target.value })}
                            placeholder="P. ex. Japó - Tardor 2026"
                        />
                    </label>
                    <label className={[formStyles["form-input"], "input-budget"].join(" ")}>
                        Pressupost ({simbolo})
                        <input
                            type="number"
                            value={viaje.presupuesto}
                            onChange={e => setViaje({ ...viaje, presupuesto: parseInt(e.target.value) })}
                        />
                    </label>
                    <div className={formStyles["form-date-grid"]}>
                        <label className={[formStyles["form-input"], "input-start"].join(" ")}>
                            Data d'inici
                            <input
                                type="date"
                                value={viaje.fecha_inicio}
                                onChange={e => setViaje({ ...viaje, fecha_inicio: e.target.value })}
                            />
                        </label>
                        <label className={[formStyles["form-input"], "input-end"].join(" ")}>
                            Data final
                            <input
                                type="date"
                                value={viaje.fecha_final}
                                onChange={e => setViaje({ ...viaje, fecha_final: e.target.value })}
                            />
                        </label>
                    </div>
                </form>
                <div className={formStyles["modal-actions"]}>
                    <button
                        type="button"
                        onClick={() => setIsViaje_FormOpen(false)}
                        className={[formStyles["btn"], formStyles["btn-cancel"]].join(" ")}
                    >Cancel·lar</button>
                    <button
                        type="button"
                        onClick={() => add_viaje(viaje)}
                        className={[formStyles["btn"], formStyles["btn-create"]].join(" ")}
                    >Crear viatge</button>
                </div>
            </section>
        </div>
    );
}

export default Home_Form;
