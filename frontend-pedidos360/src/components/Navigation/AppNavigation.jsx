import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import { useRoles } from "../../auth/useRoles";
import Icon from "../Icon";

export default function AppNavigation({ activePage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("pedidos360-theme") === "dark");
  const { instance } = useMsal();
  const { esAdminOOperador, esCliente } = useRoles();
  const inicioPath = esCliente ? "/catalogo" : "/dashboard";
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("pedidos360-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <header className="app-header app-navigation">
      <Link className="nav-brand" to={inicioPath} onClick={closeMenu}>
        <img src="/pedidos360-mark.svg" alt="" />
        <span>Pedidos360</span>
      </Link>

      <button
        className={`nav-toggle${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="primary-navigation" className={`app-nav${menuOpen ? " is-open" : ""}`} aria-label="Navegación principal">
        <Link
          to="/dashboard"
          className={activePage === "dashboard" ? "is-active" : ""}
          aria-current={activePage === "dashboard" ? "page" : undefined}
          onClick={closeMenu}
        >
          Inicio
        </Link>
        {esAdminOOperador && (
          <Link
            to="/productos"
            className={activePage === "products" ? "is-active" : ""}
            aria-current={activePage === "products" ? "page" : undefined}
            onClick={closeMenu}
          >
            Productos
          </Link>
        )}
        {esCliente && (
          <Link
            to="/catalogo"
            className={activePage === "catalog" ? "is-active" : ""}
            aria-current={activePage === "catalog" ? "page" : undefined}
            onClick={closeMenu}
          >
            Catálogo
          </Link>
        )}
        <button
          className="theme-toggle"
          type="button"
          aria-pressed={darkMode}
          onClick={() => setDarkMode((current) => !current)}
        >
          <span className="theme-toggle-icon"><Icon name={darkMode ? "sun" : "moon"} size={17} /></span>
          {darkMode ? "Modo claro" : "Modo oscuro"}
        </button>
        <button className="logout-action" type="button" onClick={() => instance.logoutRedirect()}>
          Cerrar sesión
        </button>
      </nav>
    </header>
  );
}
