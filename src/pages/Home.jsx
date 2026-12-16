import pageStyles from "./PageShared.module.css";
import sharedStyles from "../components/Shared.module.css";
import styles from "./Home.module.css";
import { Home_Card } from "../components/Home_Card.jsx";
import Home_Form from "../components/Home_Form.jsx";
import profile from "../assets/profile.png";
import useHome from "../hooks/useHome.js";
import usePerfil from "../hooks/usePerfil.js";
import Home_Filtro from "../components/Home_Filtro.jsx";

function Home() {
    const { perfil, simbolo } = usePerfil();
    const {
        viajesFiltrados,
        filtro,
        setFiltro,
        isViaje_Form_open,
        setIsViaje_FormOpen,
        add_viaje,
        deleteViaje,
    } = useHome();

    return (
        <>
            <header className={styles["home-header"]}>
                <span className={styles["brand-name"]}>Vianda<span className={styles["brand-dot"]}>.</span></span>
                <div className={styles["home-profile"]}>
                    {perfil.usuario.trim() && (
                        <span className={styles["home-username"]}>{perfil.usuario}</span>
                    )}
                    <img src={profile} alt="Imatge de perfil" className={styles["profile-image"]} />
                </div>
            </header>

            <main className={pageStyles["home-main"]}>
                <div className={pageStyles["home-heading"]}>
                    <p className={pageStyles["eyebrow"]}>Organitza la teva pròxima aventura</p>
                    <h1 className={pageStyles["home-title"]}>Els meus viatges</h1>
                </div>

                <button
                    type="button"
                    onClick={() => setIsViaje_FormOpen(true)}
                    className={sharedStyles["btn-add-travel"]}
                >
                    <span className={sharedStyles["btn-add-travel__plus"]} aria-hidden="true">+</span>
                    Nou viatge
                </button>

                <Home_Filtro filtro={filtro} onFiltroChange={setFiltro} />

                <div
                    className={styles["home-container-viaje-detail"]}
                    role="region"
                    aria-label="Llista dels meus viatges, desplaçable verticalment"
                    tabIndex={0}
                >
                    {viajesFiltrados.length > 0
                        ?
                            viajesFiltrados.map(viaje => (
                                <Home_Card
                                    key={viaje.id}
                                    viaje={viaje}
                                    delete_viaje={() => deleteViaje(viaje.id)}
                                />
                            ))
                        :
                            <p className={pageStyles["empty-state"]}>No hi ha viatges en aquesta categoria.</p>
                    }
                </div>
            </main>

            {isViaje_Form_open && (
                <Home_Form
                    simbolo={simbolo}
                    add_viaje={add_viaje}
                    setIsViaje_FormOpen={setIsViaje_FormOpen}
                />
            )}
        </>
    );
}

export default Home;
