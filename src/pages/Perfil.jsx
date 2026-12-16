import formStyles from "../components/FormShared.module.css";
import profileImage from "../assets/profile.png";
import styles from "./Perfil.module.css";
import usePerfil from "../hooks/usePerfil.js";
import { monedas } from "../data/monedas.js";

export default function Perfil() {
    const { perfil, mensaje, cambiarCampo, guardarPerfil } = usePerfil();

    return (
        <main className={styles.screen}>
            <div className={styles.content}>
                <header className={styles.header}>
                    <p className={styles.eyebrow}>DADES PERSONALS</p>
                    <h1>El meu perfil</h1>
                    <p className={styles.subtitle}>Personalitza les teves dades i les preferències dels teus viatges.</p>
                </header>

                <div className={styles.identity}>
                    <img
                        src={profileImage}
                        alt="Imatge de perfil"
                        className={styles.avatar}
                    />
                    <div className={styles.identityText}>
                        <span className={styles.identityLabel}>EL TEU COMPTE</span>
                        <strong>{perfil.usuario.trim() || "Viatger/a de Vianda"}</strong>
                        <span>El teu espai personal</span>
                    </div>
                </div>

                <section className={styles.panel} aria-labelledby="perfil-form-title">
                    <div className={styles.panelHeading}>
                        <h2 id="perfil-form-title">Informació personal</h2>
                        <p>Edita les dades i desa els canvis quan acabis.</p>
                    </div>
                    <form className={styles.formPerfil} onSubmit={guardarPerfil}>
                        <label className={[formStyles["form-input"], styles.field].join(" ")}>
                            Nom d'usuari
                            <input
                                type="text"
                                name="usuario"
                                autoComplete="username"
                                value={perfil.usuario}
                                onChange={cambiarCampo}
                            />
                        </label>
                        <div className={styles.nameGrid}>
                            <label className={[formStyles["form-input"], styles.field].join(" ")}>
                                Nom
                                <input
                                    type="text"
                                    name="nombre"
                                    autoComplete="given-name"
                                    value={perfil.nombre}
                                    onChange={cambiarCampo}
                                />
                            </label>
                            <label className={[formStyles["form-input"], styles.field].join(" ")}>
                                Cognoms
                                <input
                                    type="text"
                                    name="apellidos"
                                    autoComplete="family-name"
                                    value={perfil.apellidos}
                                    onChange={cambiarCampo}
                                />
                            </label>
                        </div>
                        <label className={[formStyles["form-input"], styles.field].join(" ")}>
                            Moneda preferida
                            <select name="moneda" value={perfil.moneda} onChange={cambiarCampo}>
                                {monedas.map(({ codigo, nombre, simbolo }) => (
                                    <option key={codigo} value={codigo}>
                                        {nombre} ({simbolo}) · {codigo}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <button
                            type="submit"
                            className={[formStyles.btn, formStyles["btn-create"], styles.saveButton].join(" ")}
                        >
                            Desa els canvis
                        </button>
                        <p className={styles.status} role="status">{mensaje}</p>
                    </form>
                </section>

                <p className={styles.note}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="5" y="10" width="14" height="11" rx="2" />
                        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>
                    Les dades del teu perfil es guarden en aquest navegador.
                </p>
            </div>
        </main>
    );
}
