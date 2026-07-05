import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  FiMapPin,
  FiCheckCircle,
  FiXCircle,
  FiNavigation,
  FiCamera,
  FiGrid,
} from "react-icons/fi";

import CameraCapture from "../Components/Camera/CameraCapture";

import useLocation from "../hooks/useLocation";
import { base64ToFile } from "../utils/base64ToFile";
import { checkIn } from "../services/attendance.service";

import "../styles/validation.css";

export default function Validation() {
  const navigate = useNavigate();

  const [photo, setPhoto] = useState("");

  const [loading, setLoading] = useState(false);

  const { latitude, longitude } = useLocation();

  const [validationResult, setValidationResult] = useState<{
    success: boolean;
    inside: boolean;
    distance: number;
    message: string;
  } | null>(null);

  const handleCapture = (img: string) => {
    setPhoto(img);
  };

  const submitAttendance = async () => {
    if (!photo) {
      toast.warning("Silakan ambil foto terlebih dahulu.");
      return;
    }

    if (latitude == null || longitude == null) {
      toast.warning("Lokasi belum tersedia.");
      return;
    }

    try {
      setLoading(true);

      const file = base64ToFile(photo, "attendance.jpg");

      const result = await checkIn({
        photo: file,
        latitude,
        longitude,
      });

      setValidationResult({
        success: result.success,
        inside: result.inside,
        distance: result.distance,
        message: result.message,
      });

      if (result.inside) {
        toast.success("Validasi berhasil");
      } else {
        toast.error("Anda berada di luar radius kantor");
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ??
          "Gagal melakukan absensi."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="validation-page">

      <div className="orange-bg"></div>

      <div className="validation-card">

        {/* HEADER */}

        <div className="validation-header">

          <h1>Attendance Validation</h1>

          <p>
            Ambil foto selfie dan lakukan validasi lokasi
            sebelum check in.
          </p>

        </div>

        {/* CONTENT */}

        <div className="validation-content">

          {/* LEFT */}

          <div className="left-panel">

            <div className="panel-title">

              <FiCamera />

              <span>Camera</span>

            </div>

            <CameraCapture onCapture={handleCapture} />

          </div>

          {/* RIGHT */}

          <div className="right-panel">

            {/* PHOTO */}

            <div className="info-card">

              <h3>

                <FiCamera />

                Foto

              </h3>

              {photo ? (
                <div className="photo-success">

                  <FiCheckCircle />

                  <div>

                    <strong>Foto berhasil diambil</strong>

                    <p>
                      Ukuran :
                      {" "}
                      {Math.round(photo.length / 1024)}
                      {" "}
                      KB
                    </p>

                  </div>

                </div>
              ) : (
                <div className="photo-empty">

                  Belum ada foto yang diambil.

                </div>
              )}

            </div>

            {/* CHECK IN */}

            <button
              className="submit-btn"
              onClick={submitAttendance}
              disabled={!photo || loading}
            >
              {loading ? "Submitting..." : "CHECK IN"}
            </button>

            {/* LOCATION */}

            <div className="info-card">

              <h3>

                <FiMapPin />

                Lokasi

              </h3>

              <div className="location-item">

                <span>

                  <FiNavigation />

                  Latitude

                </span>

                <strong>

                  {latitude ?? "-"}

                </strong>

              </div>

              <div className="location-item">

                <span>

                  <FiNavigation />

                  Longitude

                </span>

                <strong>

                  {longitude ?? "-"}

                </strong>

              </div>

            </div>

            {/* RESULT */}

            {validationResult && (

              <div
                className={
                  validationResult.inside
                    ? "success-card"
                    : "error-card"
                }
              >

                <div className="result-title">

                  {validationResult.inside ? (
                    <FiCheckCircle />
                  ) : (
                    <FiXCircle />
                  )}

                  <h3>

                    {validationResult.inside
                      ? "Validasi Berhasil"
                      : "Validasi Gagal"}

                  </h3>

                </div>

                <div className="result-row">

                  <span>Jarak</span>

                  <strong>

                    {validationResult.distance.toFixed(2)}
                    {" "}
                    Meter

                  </strong>

                </div>

                <div className="result-row">

                  <span>Status</span>

                  <strong>

                    {validationResult.inside
                      ? "Di Dalam Radius"
                      : "Di Luar Radius"}

                  </strong>

                </div>

                <p className="message">

                  {validationResult.message}

                </p>

                {validationResult.inside && (

                  <button
                    className="dashboard-btn"
                    onClick={() =>
                      navigate("/dashboard")
                    }
                  >

                    <FiGrid />

                    Masuk Dashboard

                  </button>

                )}

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}