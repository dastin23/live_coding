import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FiUser,
  FiLock,
  FiArrowRight,
  FiShield,
} from "react-icons/fi";
import { login } from "../services/auth.service";
import logo from "../assets/icon/L.png";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const result = await login({
        username: form.username,
        password: form.password,
      });

      localStorage.setItem("token", result.token);

      toast.success("Login berhasil");

      navigate("/validation");
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="left-bg">
        <div className="circle one"></div>
        <div className="circle two"></div>
      </div>

      <div className="right-bg"></div>

      <form className="login-card" onSubmit={submit}>

        <img src={logo} className="logo" alt="logo" />

        <h1>Attendance Login</h1>

        <p>Silakan login untuk melanjutkan</p>

        <div className="input-group">

          {/* <FiUser className="icon" /> */}

          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={onChange}
          />

        </div>

        <div className="input-group">

          {/* <FiLock className="icon" /> */}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={onChange}
          />

        </div>

        <button disabled={loading}>

          {loading ? (
            "Loading..."
          ) : (
            <>
              LOGIN
              <FiArrowRight />
            </>
          )}

        </button>

        <div className="footer">

          <FiShield />

          <span>Aman & Terlindungi</span>

        </div>

      </form>

    </div>
  );
}