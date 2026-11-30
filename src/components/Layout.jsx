import { Outlet, useLocation, useNavigate } from "react-router-dom";

export default function Layout() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const isHome = pathname === "/";

    return (
        <div className="app-shell">
            <Outlet />
            <footer className="app-footer">
                <nav className="bottom-nav" aria-label="Navegació principal">
                    <button
                        className={`bottom-nav__item${isHome ? " is-active" : ""}`}
                        type="button"
                        onClick={() => navigate("/")}
                        aria-current={isHome ? "page" : undefined}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" />
                        </svg>
                        <span>Inici</span>
                    </button>
                </nav>
            </footer>
        </div>
    );
}
