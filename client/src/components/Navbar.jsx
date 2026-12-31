import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {
  const { navigate, token } = useAppContext();


  return (
    <div className="site-nav flex justify-between items-center">
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt="QuickAIblog"
        className="w-32 sm:w-44 cursor-pointer"
      />
      <button
        onClick={() => navigate("/admin")}
        className="nav-cta flex items-center gap-2 rounded-full text-sm cursor-pointer text-white"
      >
        {token ? "Dashboard" : "Login"}
        <img src={assets.arrow} alt="arrow" className="w-3" />
      </button>
    </div>
  );
};

export default Navbar;
