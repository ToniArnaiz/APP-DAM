import styles from './Home_Filtro.module.css';
const opciones = [
    { valor: "Todos", texto: "Tots" },
    { valor: "Pasados", texto: "Passats" },
    { valor: "Futuros", texto: "Futurs" },
];

export default function Home_Filtro({ filtro, onFiltroChange }) {
    return (
        <div className={styles["filter-tabs"]} role="group" aria-label="Filtrar viatges">
            {opciones.map(({ valor, texto }) => (
                <button
                    key={valor}
                    className={[styles["filter-tab"], filtro === valor ? styles["is-active"] : ""].filter(Boolean).join(" ")}
                    type="button"
                    aria-pressed={filtro === valor}
                    onClick={() => onFiltroChange(valor)}
                >
                    {texto}
                </button>
            ))}
        </div>
    );
}
