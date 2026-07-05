import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiMapPin,
  FiFileText,
  FiCalendar,
  FiTruck,
  FiArrowLeft,
  FiCheck,
} from "react-icons/fi";

import { createBusinessTrip } from "../services/businessTrip.service";
import { getVehicles } from "../services/vehicle.service";

import "../styles/businessTrip.css";

export default function CreateBusinessTrip() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [vehicles, setVehicles] = useState<any[]>([]);

  const [form, setForm] = useState({
    destination: "",
    purpose: "",
    departure_date: "",
    return_date: "",
    vehicle_id: "",
  });

  const loadVehicles = async () => {
    try {
      const res = await getVehicles();
      setVehicles(res);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      await createBusinessTrip(form);

      navigate("/business-trip");

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="trip-page">

      <div className="trip-form-card">

        <div className="trip-form-header">

          <div>

            <h1>Create Business Trip</h1>

            <p>

              Lengkapi informasi perjalanan dinas.

            </p>

          </div>

        </div>

        <form
          onSubmit={handleSubmit}
          className="trip-form"
        >

          {/* Destination */}

          <div className="trip-input">

            <label>

              <FiMapPin />

              Destination

            </label>

            <input
              name="destination"
              placeholder="Contoh : Jakarta"
              value={form.destination}
              onChange={handleChange}
              required
            />

          </div>

          {/* Vehicle */}

          <div className="trip-input">

            <label>

              <FiTruck />

              Vehicle

            </label>

            <select
              name="vehicle_id"
              value={form.vehicle_id}
              onChange={handleChange}
            >

              <option value="">
                Pilih Kendaraan
              </option>

              {vehicles.map((v) => (

                <option
                  key={v.id}
                  value={v.id}
                >

                  {v.plate_number} - {v.brand}

                </option>

              ))}

            </select>

          </div>

          {/* Purpose */}

          <div className="trip-input full-width">

            <label>

              <FiFileText />

              Purpose

            </label>

            <textarea
              rows={5}
              name="purpose"
              placeholder="Tuliskan tujuan perjalanan..."
              value={form.purpose}
              onChange={handleChange}
              required
            />

          </div>

          {/* Departure */}

          <div className="trip-input">

            <label>

              <FiCalendar />

              Departure

            </label>

            <input
              type="date"
              name="departure_date"
              value={form.departure_date}
              onChange={handleChange}
              required
            />

          </div>

          {/* Return */}

          <div className="trip-input">

            <label>

              <FiCalendar />

              Return

            </label>

            <input
              type="date"
              name="return_date"
              value={form.return_date}
              onChange={handleChange}
              required
            />

          </div>

          <div className="trip-action full-width">

            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate("/business-trip")}
            >

              <FiArrowLeft />

              Cancel

            </button>

            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >

              <FiCheck />

              {loading
                ? "Submitting..."
                : "Submit Request"}

            </button>

          </div>

        </form>

      </div>

    </div>

  );

}