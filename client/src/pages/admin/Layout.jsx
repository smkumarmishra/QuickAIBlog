import { assets } from "../../assets/assets";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/admin/Sidebar";
import { useAppContext } from "../../context/AppContext";
import { useEffect, useState } from "react";

const Layout = () => {
  const { axios, setToken, navigate } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    axios.defaults.headers.common["Authorization"] = null;
    setToken(null);
    setIsMenuOpen(false);
    navigate("/");
  };

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <>
      <div className="admin-topbar flex items-center justify-between py-2 px-4 sm:px-12 border-b">
        <img
          onClick={() => navigate("/")}
          src={assets.logo}
          alt="QuickAIblog"
          className="w-32 sm:w-40 cursor-pointer"
        />
        <button
          onClick={logout}
          className="admin-topbar-logout text-sm px-8 py-2 bg-primary text-white rounded-full cursor-pointer"
        >
          Logout
        </button>
        <button
          type="button"
          className="admin-menu-toggle"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close admin menu" : "Open admin menu"}
          aria-expanded={isMenuOpen}
          aria-controls="admin-navigation"
        >
          {isMenuOpen ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      <div className="admin-workspace flex">
        <button
          type="button"
          className={`admin-sidebar-backdrop ${isMenuOpen ? "is-open" : ""}`}
          onClick={() => setIsMenuOpen(false)}
          aria-label="Close admin menu"
          tabIndex={isMenuOpen ? 0 : -1}
        />
        <Sidebar
          isOpen={isMenuOpen}
          onNavigate={() => setIsMenuOpen(false)}
          onLogout={logout}
        />
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
