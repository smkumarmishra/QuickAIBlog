import { assets } from "../../assets/assets";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/admin/Sidebar";
import { useAppContext } from "../../context/AppContext";

const Layout = () => {
  const { axios, setToken, navigate } = useAppContext();

  const logout = () => {
    localStorage.removeItem("token");
    axios.defaults.headers.common["Authorization"] = null;
    setToken(null);
    navigate("/");
  };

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
          className="text-sm px-8 py-2 bg-primary text-white rounded-full cursor-pointer"
        >
          Logout
        </button>
      </div>

      <div className="admin-workspace flex">
        <Sidebar />
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
