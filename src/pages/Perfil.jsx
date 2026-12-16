import pageStyles from "./PageShared.module.css";
import formStyles from "../components/FormShared.module.css";
import styles from "./Perfil.module.css";
import usePerfil from "../hooks/usePerfil.js";
import { monedas } from "../data/monedas.js";

export default function Perfil() {
    const { perfil, mensaje, cambiarCampo, guardarPerfil } = usePerfil();

    return (
        <main className={pageStyles["home-main"]}>
            <div className={pageStyles["home-heading"]}>
                <p className={pageStyles["eyebrow"]}>Dades personals</p>
                <h1 className={pageStyles["home-title"]}>El meu perfil</h1>
            </div>
            <form className={styles["form-perfil"]} onSubmit={guardarPerfil}>
                <label className={formStyles["form-input"]}>
                    Nom d'usuari
                    <input type="text" name="usuario" autoComplete="username"
                        value={perfil.usuario} onChange={cambiarCampo} />
                </label>
                <label className={formStyles["form-input"]}>
                    Nom
                    <input type="text" name="nombre" autoComplete="given-name"
                        value={perfil.nombre} onChange={cambiarCampo} />
                </label>
                <label className={formStyles["form-input"]}>
                    Cognoms
                    <input type="text" name="apellidos" autoComplete="family-name"
                        value={perfil.apellidos} onChange={cambiarCampo} />
                </label>
                <label className={formStyles["form-input"]}>
                    Moneda
                    <select name="moneda" value={perfil.moneda} onChange={cambiarCampo}>
                        {monedas.map(({ codigo, nombre, simbolo }) => (
                            <option key={codigo} value={codigo}>
                                {nombre} ({simbolo}) · {codigo}
                            </option>
                        ))}
                    </select>
                </label>
                <button type="submit" className={["btn", "btn-create"].join(" ")}>Desa els canvis</button>
                <span role="status">{mensaje}</span>
            </form>
        </main>
    );
}
