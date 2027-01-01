import { NavLink } from "react-router-dom";
import { assets } from "../../assets/assets";

const Sidebar = ({ isOpen, onNavigate, onLogout }) => {
  return (
    <nav
      id="admin-navigation"
      aria-label="Admin navigation"
      className={`admin-sidebar flex flex-col border-r min-h-full ${
        isOpen ? "is-open" : ""
      }`}
    >
      <NavLink
        end={true}
        to="/admin"
        onClick={onNavigate}
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${
            isActive && "bg-primary/10 border-r-4 border-primary"
          }`
        }
      >
        <img src={assets.home_icon} alt="home" className="min-w-4 w-5" />
        <p>Dashboard</p>
      </NavLink>

      <NavLink
        to="/admin/addBlog"
        onClick={onNavigate}
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${
            isActive && "bg-primary/10 border-r-4 border-primary"
          }`
        }
      >
        <img src={assets.add_icon} alt="add" className="min-w-4 w-5" />
        <p>Add blogs</p>
      </NavLink>

      <NavLink
        to="/admin/listBlog"
        onClick={onNavigate}
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${
            isActive && "bg-primary/10 border-r-4 border-primary"
          }`
        }
      >
        <img src={assets.list_icon} alt="list" className="min-w-4 w-5" />
        <p>Blog lists</p>
      </NavLink>

      <NavLink
        to="/admin/comments"
        onClick={onNavigate}
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${
            isActive && "bg-primary/10 border-r-4 border-primary"
          }`
        }
      >
        <img src={assets.comment_icon} alt="message" className="min-w-4 w-5" />
        <p>Comments</p>
      </NavLink>

      <button
        type="button"
        onClick={onLogout}
        className="admin-sidebar-logout flex items-center gap-3 py-3.5 px-3"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 17l5-5-5-5M15 12H3M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
        </svg>
        <span>Logout</span>
      </button>
    </nav>
  );
};

export default Sidebar;
