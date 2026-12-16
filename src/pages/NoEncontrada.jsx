import sharedStyles from "../components/Shared.module.css";
import styles from "./NoEncontrada.module.css";
import { Link } from "react-router-dom";

export default function NoEncontrada() {
    return (
        <main className={styles["not-found"]}>
            <h1>404 · Pàgina no trobada</h1>
            <p>Aquesta adreça no correspon a cap pàgina de Vianda.</p>
            <Link className={sharedStyles["primary-button"]} to="/">
                Torna a l’inici
            </Link>
        </main>
    );
}
