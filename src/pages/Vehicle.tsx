import { useEffect, useMemo, useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiTruck,
  FiCheckCircle,
  FiTool,
  FiXCircle,
  FiEdit2,
  FiTrash2,
  FiX,
  FiSave,
} from "react-icons/fi";

import {
  getVehicles,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} from "../services/vehicle.service";

import type { Vehicle } from "../interfaces/vehicle";

import "../styles/vehicle.css";

export default function VehiclePage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [loading, setLoading] = useState(false);

  const [isEdit, setIsEdit] = useState(false);

  const [form, setForm] = useState({
    id: null as number | null,
    plate_number: "",
    brand: "",
    type: "",
    year: "",
    status: "available",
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

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) =>
      (v.plate_number + v.brand + v.type)
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [vehicles, search]);

  const total = vehicles.length;

  const available = vehicles.filter((x) => x.status === "available").length;

  const maintenance = vehicles.filter((x) => x.status === "maintenance").length;

  const used = vehicles.filter((x) => x.status === "used").length;

  const resetForm = () => {
    setForm({
      id: null,
      plate_number: "",
      brand: "",
      type: "",
      year: "",
      status: "available",
    });

    setIsEdit(false);

    setShowModal(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (isEdit && form.id) {
        await updateVehicle(form.id, form);
      } else {
        await createVehicle(form);
      }

      resetForm();

      loadVehicles();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const editVehicle = (vehicle: Vehicle) => {
    setForm({
      id: vehicle.id,
      plate_number: vehicle.plate_number,
      brand: vehicle.brand,
      type: vehicle.type,
      year: vehicle.year.toString(),
      status: vehicle.status,
    });

    setIsEdit(true);

    setShowModal(true);
  };

  const removeVehicle = async (id: number) => {
    if (!window.confirm("Delete this vehicle?")) return;

    await deleteVehicle(id);

    loadVehicles();
  };

  const badge = (status: string) => {
    switch (status) {
      case "available":
        return "badge available";

      case "maintenance":
        return "badge maintenance";

      default:
        return "badge used";
    }
  };

  return (
    <div className="vehicle-page">
      <div className="vehicle-header">
        <div>
          <h1>Vehicle Management</h1>

          <p>Kendaraan Operasional</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}>
          <FiPlus />
          Add Vehicle
        </button>
      </div>

      <div className="vehicle-summary">
        <div className="summary-card">
          <FiTruck />
          <div>
            <span>Total</span>
            <h2>{total}</h2>
          </div>
        </div>

        <div className="summary-card">
          <FiCheckCircle />
          <div>
            <span>Available</span>
            <h2>{available}</h2>
          </div>
        </div>

        <div className="summary-card">
          <FiTool />
          <div>
            <span>Maintenance</span>
            <h2>{maintenance}</h2>
          </div>
        </div>

        <div className="summary-card">
          <FiXCircle />
          <div>
            <span>Used</span>
            <h2>{used}</h2>
          </div>
        </div>
      </div>

      <div className="vehicle-toolbar">
        <div className="search-box">
          <FiSearch />

          <input
            placeholder="Search vehicle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="vehicle-table-card">
        <table className="vehicle-table">
          <thead>
            <tr>
              <th>Plate</th>
              <th>Brand</th>
              <th>Type</th>
              <th>Year</th>
              <th>Status</th>
              <th style={{ width: "140px" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredVehicles.map((v) => (
              <tr key={v.id}>
                <td>{v.plate_number}</td>
                <td>{v.brand}</td>
                <td>{v.type}</td>
                <td>{v.year}</td>

                <td>
                  <span className={badge(v.status)}>{v.status}</span>
                </td>

                <td>
                  <button
                    className="icon-btn edit"
                    onClick={() => editVehicle(v)}>
                    <FiEdit2 />
                  </button>

                  <button
                    className="icon-btn delete"
                    onClick={() => removeVehicle(v.id)}>
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="vehicle-modal">
            <div className="modal-header">
              <h2>{isEdit ? "Edit Vehicle" : "Add Vehicle"}</h2>
            </div>

            <form onSubmit={handleSubmit} className="vehicle-form">
              <input
                name="plate_number"
                placeholder="Plate Number"
                value={form.plate_number}
                onChange={handleChange}
                required
              />

              <input
                name="brand"
                placeholder="Brand"
                value={form.brand}
                onChange={handleChange}
                required
              />

              <input
                name="type"
                placeholder="Type"
                value={form.type}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="year"
                placeholder="Year"
                value={form.year}
                onChange={handleChange}
                required
              />

              <select name="status" value={form.status} onChange={handleChange}>
                <option value="available">Available</option>
                <option value="used">Used</option>
                <option value="maintenance">Maintenance</option>
              </select>

              <div className="modal-action">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}>
                  <FiX />
                  Cancel
                </button>

                <button className="save-btn" disabled={loading}>
                  <FiSave />
                  {loading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
