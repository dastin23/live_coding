import { NavLink, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiCamera,
  FiTruck,
  FiTruck as FiVehicle,
  FiClock,
  FiUser,
  FiSettings,
  FiLogOut,
  FiMap
} from "react-icons/fi";

// import logo from "../assets/icon/L.png";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const menus = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: <FiHome />,
    },
    {
      title: "Attendance",
      path: "/validation",
      icon: <FiCamera />,
    },
    {
      title: "Business Trip",
      path: "/business-trip",
      icon: <FiMap />,
    },
    {
      title: "Vehicle",
      path: "/vehicle",
      icon: <FiVehicle />,
    },
    // {
    //   title: "History",
    //   path: "/history",
    //   icon: <FiClock />,
    // },
    // {
    //   title: "Profile",
    //   path: "/profile",
    //   icon: <FiUser />,
    // },
    // {
    //   title: "Settings",
    //   path: "/settings",
    //   icon: <FiSettings />,
    // },
  ];

  return (
    <aside className="sidebar">
      {/* LOGO */}

      <div className="sidebar-logo">
        {/* <img src={logo} className="lsogo" alt="logo" /> */}

        <h2>LIVE CODING</h2>
      </div>

      {/* MENU */}

      <div className="sidebar-menu">
        {menus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) => (isActive ? "menu active" : "menu")}>
            <span className="menu-icon">{menu.icon}</span>

            <span>{menu.title}</span>
          </NavLink>
        ))}
      </div>

      {/* FOOTER */}

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={logout}>
          <FiLogOut />
          Logout
        </button>
      </div>
    </aside>
  );
}
