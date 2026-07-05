import { useEffect, useState } from "react";
import {
  FiBell,
  FiCalendar,
  FiClock,
  FiUser,
} from "react-icons/fi";

export default function Navbar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="navbar">

      <div className="navbar-left">

        <h2>Dashboard</h2>

        <span className="breadcrumb">
          Home / Dashboard
        </span>

      </div>

      <div className="navbar-right">

        <div className="date-time">

          <div>

            <FiCalendar />

            {time.toLocaleDateString("id-ID", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}

          </div>

          <div>

            <FiClock />

            {time.toLocaleTimeString("id-ID")}

          </div>

        </div>

        <button className="notification-btn">

          <FiBell />

        </button>

        <div className="user-info">

          <div className="avatar">

            <FiUser />

          </div>

          <div>

            <h4>Dastin</h4>

            <span>Software Engineer</span>

          </div>

        </div>

      </div>

    </header>
  );
}