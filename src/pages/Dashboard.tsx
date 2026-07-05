import { useEffect, useState } from "react";
import { FiSun, FiUser, FiBriefcase, FiMapPin, FiClock } from "react-icons/fi";

import { dashboard } from "../services/dashboard.service";

import CardMenu from "../Components/dashboard/CardMenu";

import "../styles/dashboard.css";

export default function Dashboard() {
  const [employee, setEmployee] = useState<any>(null);
  const [today, setToday] = useState<any>(null);

  const loadDashboard = async () => {
    try {
      const res = await dashboard();

      setEmployee(res.employee);
      setToday(res.today);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="dashboard-content">
      {/* ================= WELCOME ================= */}

      <div className="welcome-card">
        <div className="welcome-left">
          <div className="welcome-icon">
            <FiSun />
          </div>

          <div>
            <h2>Good Morning 👋</h2>

            <p>Selamat datang kembali di Attendance System</p>
          </div>
        </div>
      </div>

      {/* ================= SUMMARY ================= */}

      <div className="summary-grid">
        <div className="summary-card">
          <FiUser className="summary-icon" />

          <div>
            <small>Employee</small>

            <h3>{employee?.fullname ?? "-"}</h3>
          </div>
        </div>

        <div className="summary-card">
          <FiBriefcase className="summary-icon" />

          <div>
            <small>Department</small>

            <h3>{employee?.department ?? "-"}</h3>
          </div>
        </div>

        <div className="summary-card">
          <FiMapPin className="summary-icon" />

          <div>
            <small>Position</small>

            <h3>{employee?.position ?? "-"}</h3>
          </div>
        </div>
      </div>

      {/* ================= TODAY ================= */}

      <div className="attendance-card">
        <div className="card-header">
          <h2>Today's Attendance</h2>
        </div>

        {today ? (
          <div className="attendance-grid">
            <div className="attendance-item">
              <span>Status</span>

              <h3>{today.status}</h3>
            </div>

            <div className="attendance-item">
              <span>Check In</span>

              <h3>{today.check_in}</h3>
            </div>

            <div className="attendance-item">
              <span>Distance</span>

              <h3>{today.distance} m</h3>
            </div>
          </div>
        ) : (
          <div className="empty-attendance">
            <FiClock />

            <p>Belum melakukan check in hari ini.</p>
          </div>
        )}
      </div>
    </div>
  );
}
