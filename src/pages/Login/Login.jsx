import { useState } from "react";

import { Navigate, useNavigate } from "react-router-dom";

import api from "../../services/api";

import { useAuth } from "../../context/AuthContext";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUsers,
  FiBriefcase,
  FiShield,
} from "react-icons/fi";

const Login = () => {
  const navigate = useNavigate();

  const {
    login,
    user,
    loading: authLoading,
  } = useAuth();

  if (authLoading) {
    return null;
  }

  if (user) {
    return (
      <Navigate
        to={
          user.role === "admin"
            ? "/admin/dashboard"
            : "/employee/dashboard"
        }
        replace
      />
    );
  }

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setApiError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setApiError("");

      const response = await api.post("/auth/login", {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      const { token, user } = response.data;

      if (!token || !user) {
        setApiError("Invalid login response.");
        return;
      }

      if (!["admin", "employee"].includes(user.role)) {
        setApiError("Invalid user role.");
        return;
      }

      login(token, user);

      if (user.role === "admin") {
        navigate("/admin/dashboard", {
          replace: true,
        });
      } else {
        navigate("/employee/dashboard", {
          replace: true,
        });
      }
    } catch (error) {
      console.error(
        "Login Error:",
        error.response?.data || error.message
      );

      setApiError(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid min-vh-100"
      style={{
        "--bs-primary": "#6f42c1",
        "--bs-primary-rgb": "111, 66, 193",
      }}
    >
      <div className="row min-vh-100">
        {/* Left Section */}
        <div
          className="col-lg-6 d-none d-lg-flex text-white align-items-center justify-content-center"
          style={{
            backgroundColor: "#6f42c1",
          }}
        >
          <div className="text-center px-5">
            <h1 className="display-4 fw-bold mb-3">
              Employee Management
            </h1>

            <p className="lead mb-5">
              Manage Employees, Departments and Company Operations from one
              secure dashboard.
            </p>

            <div className="bg-white text-dark rounded-4 p-4 shadow mb-3">
              <div className="d-flex align-items-center">
                <FiUsers
                  size={35}
                  className="me-3"
                  style={{ color: "#6f42c1" }}
                />

                <div className="text-start">
                  <h5 className="fw-bold mb-1">
                    Employee Management
                  </h5>

                  <small>
                    Add, Edit & Manage Employees Easily.
                  </small>
                </div>
              </div>
            </div>

            <div className="bg-white text-dark rounded-4 p-4 shadow mb-3">
              <div className="d-flex align-items-center">
                <FiBriefcase
                  size={35}
                  className="me-3"
                  style={{ color: "#20c997" }}
                />

                <div className="text-start">
                  <h5 className="fw-bold mb-1">
                    Department Management
                  </h5>

                  <small>
                    Organize departments efficiently.
                  </small>
                </div>
              </div>
            </div>

            <div className="bg-white text-dark rounded-4 p-4 shadow">
              <div className="d-flex align-items-center">
                <FiShield
                  size={35}
                  className="me-3"
                  style={{ color: "#dc3545" }}
                />

                <div className="text-start">
                  <h5 className="fw-bold mb-1">
                    Secure Authentication
                  </h5>

                  <small>
                    JWT Based Role Authentication.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div
          className="col-lg-6 d-flex align-items-center justify-content-center"
          style={{
            backgroundColor: "#f5f3fa",
          }}
        >
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{
              width: "100%",
              maxWidth: "430px",
            }}
          >
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <div
                  className="text-white rounded-circle mx-auto d-flex align-items-center justify-content-center fw-bold"
                  style={{
                    width: 80,
                    height: 80,
                    fontSize: 28,
                    backgroundColor: "#6f42c1",
                  }}
                >
                  EMS
                </div>

                <h2 className="fw-bold mt-3">
                  Welcome Back
                </h2>

                <p className="text-muted">
                  Login to your account
                </p>
              </div>

              {apiError && (
                <div
                  className="alert alert-danger"
                  role="alert"
                >
                  {apiError}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <FiMail />
                    </span>

                    <input
                      type="email"
                      name="email"
                      className={`form-control ${
                        errors.email ? "is-invalid" : ""
                      }`}
                      placeholder="Enter Email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                    />
                  </div>

                  {errors.email && (
                    <small className="text-danger">
                      {errors.email}
                    </small>
                  )}
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <FiLock />
                    </span>

                    <input
                      type={
                        showPassword ? "text" : "password"
                      }
                      name="password"
                      className={`form-control ${
                        errors.password ? "is-invalid" : ""
                      }`}
                      placeholder="Enter Password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="current-password"
                    />

                    <button
                      className="btn"
                      style={{
                        border: "1px solid #ced4da",
                        color: "#6f42c1",
                        backgroundColor: "#fff",
                      }}
                      type="button"
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? (
                        <FiEyeOff />
                      ) : (
                        <FiEye />
                      )}
                    </button>
                  </div>

                  {errors.password && (
                    <small className="text-danger">
                      {errors.password}
                    </small>
                  )}
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="btn text-white w-100 py-2 fw-bold"
                  style={{
                    backgroundColor: "#6f42c1",
                    borderColor: "#6f42c1",
                  }}
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

              <p className="text-center text-muted small mt-4 mb-0">
                Admin and employees use the same login.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;