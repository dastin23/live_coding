import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiPlus,
  FiSearch,
  FiTruck,
  FiCheckCircle,
  FiClock,
  FiXCircle,
} from "react-icons/fi";

import { getBusinessTrips } from "../services/businessTrip.service";
import type { BusinessTrip } from "../interfaces/businessTrip";

import "../styles/businessTrip.css";

export default function BusinessTripPage() {

  const [trips, setTrips] = useState<BusinessTrip[]>([]);
  const [search, setSearch] = useState("");

  const loadTrips = async () => {
    try {
      const res = await getBusinessTrips();
      setTrips(res);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadTrips();
  }, []);

  const filteredTrips = useMemo(() => {
    return trips.filter((trip) =>
      (
        trip.destination +
        trip.purpose +
        (trip.vehicle?.plate_number ?? "")
      )
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search, trips]);

  const total = trips.length;

  const approved = trips.filter(
    (x) => x.status === "approved"
  ).length;

  const pending = trips.filter(
    (x) => x.status === "waiting"
  ).length;

  const rejected = trips.filter(
    (x) => x.status === "rejected"
  ).length;

  const badgeClass = (status: string) => {
    switch (status) {
      case "approved":
        return "badge approved";

      case "pending":
        return "badge pending";

      default:
        return "badge rejected";
    }
  };

  return (

    <div className="trip-page">

      {/* HEADER */}

      <div className="trip-header">

        <div>

          <h1>Business Trip</h1>

          <p>
            Kelola seluruh perjalanan dinas karyawan
          </p>

        </div>

        <Link
          to="/business-trip/create"
          className="new-trip-btn"
        >

          <FiPlus />

          New Trip

        </Link>

      </div>

      {/* SUMMARY */}

      <div className="trip-summary">

        <div className="summary-box">

          <FiTruck />

          <div>

            <span>Total Trip</span>

            <h2>{total}</h2>

          </div>

        </div>

        <div className="summary-box">

          <FiCheckCircle />

          <div>

            <span>Approved</span>

            <h2>{approved}</h2>

          </div>

        </div>

        <div className="summary-box">

          <FiClock />

          <div>

            <span>Pending</span>

            <h2>{pending}</h2>

          </div>

        </div>

        <div className="summary-box">

          <FiXCircle />

          <div>

            <span>Rejected</span>

            <h2>{rejected}</h2>

          </div>

        </div>

      </div>

      {/* SEARCH */}

      <div className="trip-toolbar">

        <div className="search-box">

          <FiSearch />

          <input
            type="text"
            placeholder="Search destination, vehicle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      {/* TABLE */}

      <div className="trip-table-card">

        <table className="trip-table">

          <thead>

            <tr>

              <th>Destination</th>

              <th>Purpose</th>

              <th>Departure</th>

              <th>Return</th>

              <th>Vehicle</th>

              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {filteredTrips.length === 0 && (

              <tr>

                <td colSpan={6} className="empty">

                  No Business Trip Found

                </td>

              </tr>

            )}

            {filteredTrips.map((trip) => (

              <tr key={trip.id}>

                <td>{trip.destination}</td>

                <td>{trip.purpose}</td>

                <td>{trip.departure_date}</td>

                <td>{trip.return_date}</td>

                <td>

                  {trip.vehicle
                    ? trip.vehicle.plate_number
                    : "-"}

                </td>

                <td>

                  <span className={badgeClass(trip.status)}>

                    {trip.status}

                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}