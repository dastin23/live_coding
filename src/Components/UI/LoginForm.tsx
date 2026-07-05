import { useEffect, useMemo, useState } from "react";
import CameraCapture from "../Camera/CameraCapture";
import { useLocation } from "../../hooks/useLocation";
import { calculateDistance } from "../../utils/distance";
import { useNavigate } from "react-router-dom";

const OFFICE = {
    latitude: -6.200000,
    longitude: 106.816000,
    radius: 100, // meter
};

export default function LoginForm() {
    const navigate = useNavigate();

    const { location, getLocation } = useLocation();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [photo, setPhoto] = useState<string | null>(null);

    useEffect(() => {
        getLocation();
    }, []);

    const distance = useMemo(() => {
        if (!location) return null;

        return calculateDistance(
            OFFICE.latitude,
            OFFICE.longitude,
            location.latitude,
            location.longitude
        );
    }, [location]);

    const isInsideRadius = useMemo(() => {
        if (distance === null) return false;

        return distance <= OFFICE.radius;
    }, [distance]);

    const canLogin = useMemo(() => {
        return (
            username.trim() !== "" &&
            password.trim() !== "" &&
            photo !== null &&
            location !== null &&
            isInsideRadius
        );
    }, [
        username,
        password,
        photo,
        location,
        isInsideRadius,
    ]);

    const handleLogin = async () => {

        if (!canLogin) return;

        const payload = {
            username,
            password,
            photo,
            latitude: location?.latitude,
            longitude: location?.longitude,
            radius: distance,
        };

        console.log(payload);

        /**
         * nanti kirim ke Laravel
         *
         * await login(payload)
         */

        navigate("/dashboard");
    };

    return (
        <form
            onSubmit={handleLogin}
            className="w-full max-w-xl rounded-xl bg-white shadow-xl p-8"
        >
            <h2 className="text-3xl font-bold mb-6 text-center">
                Login Absensi
            </h2>

            <div className="space-y-4">
                <input
                    className="w-full rounded border p-3"
                    placeholder="Username"
                    value={username}
                    onChange={(e) =>
                        setUsername(e.target.value)
                    }
                />

                <input
                    className="w-full rounded border p-3"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />
            </div>

            <div className="my-6">
                <CameraCapture
                    onCapture={(image) => setPhoto(image)}
                />
            </div>

            {photo && (
                <div className="mb-6">
                    <h3 className="font-semibold mb-2">
                        Preview Foto
                    </h3>

                    <img
                        src={photo}
                        alt="Captured"
                        className="rounded-lg border w-full"
                    />
                </div>
            )}

            <div className="rounded-lg border p-4 space-y-2 bg-gray-50">
                <h3 className="font-semibold">
                    Informasi Lokasi
                </h3>

                <p>
                    Latitude :
                    {" "}
                    {location?.latitude ?? "-"}
                </p>

                <p>
                    Longitude :
                    {" "}
                    {location?.longitude ?? "-"}
                </p>

                <p>
                    Radius :
                    {" "}
                    {distance
                        ? `${distance.toFixed(2)} Meter`
                        : "-"}
                </p>

                <p
                    className={`font-semibold ${
                        isInsideRadius
                            ? "text-green-600"
                            : "text-red-600"
                    }`}
                >
                    {isInsideRadius
                        ? "🟢 Dalam Radius"
                        : "🔴 Di Luar Radius"}
                </p>
            </div>

            <button
                type="submit"
                disabled={!canLogin}
                className={`mt-6 w-full rounded-lg p-3 text-white font-semibold transition ${
                    canLogin
                        ? "bg-blue-600 hover:bg-blue-700"
                        : "bg-gray-400 cursor-not-allowed"
                }`}
            >
                Login
            </button>
        </form>
    );
}