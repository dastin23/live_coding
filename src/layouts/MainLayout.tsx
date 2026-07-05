import { Outlet } from "react-router-dom";

import Sidebar from "../Components/dashboard/Sidebar";
import Navbar from "../Components/dashboard/Navbar";

export default function MainLayout() {
  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="dashboard-content">

          <Outlet />

        </div>

      </div>

    </div>
  );
}