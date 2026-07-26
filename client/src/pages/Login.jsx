import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaDumbbell,
} from "react-icons/fa";
import { toast } from "react-toastify";

import API from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/users/login", formData);

      localStorage.setItem("token", res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      toast.success("Welcome Back!");

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Login Failed"
      );

    }
  };

  return (
  <div className="login-page">

    <div className="login-left">

      <div className="overlay">

        <div className="brand">

          <FaDumbbell className="brand-icon" />

          <h1>FITZONE</h1>

          <p>
            Train Hard.
            <br />
            Stay Strong.
          </p>

        </div>

      </div>

    </div>

    <div className="login-right">

      <div className="login-card">

        <h2>Welcome Back 👋</h2>

        <p>
          Login to continue your fitness journey.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-box">

            <FaEnvelope />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-box">

            <FaLock />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <span
              className="eye"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </span>

          </div>

          <button
            className="login-btn"
            type="submit"
          >
            LOGIN
          </button>

        </form>

        <p className="register-text">

          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </div>

    </div>

  </div>
);
}

export default Login;