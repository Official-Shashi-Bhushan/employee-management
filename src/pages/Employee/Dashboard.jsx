import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiBriefcase,
  FiCalendar,
  FiMapPin,
  FiDollarSign,
  FiCheckCircle,
} from "react-icons/fi";

const Dashboard = () => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/dashboard/employee");

        if (response.data?.success) {
          setEmployee(response.data.data);
        } else {
          setError("Unable to load employee dashboard.");
        }
      } catch (error) {
        console.error(
          "Employee Dashboard Error:",
          error.response?.data || error.message,
        );

        setError(
          error.response?.data?.message || "Failed to load employee dashboard.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{ minHeight: "60vh" }}
      >
        <div
          className="spinner-border"
          role="status"
          style={{
            width: "3rem",
            height: "3rem",
            color: "#6f42c1",
          }}
        >
          <span className="visually-hidden">Loading...</span>
        </div>

        <h5 className="mt-3 text-muted">Loading Dashboard...</h5>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-danger shadow-sm">{error}</div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-warning shadow-sm">
          Employee information not found.
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div
        className="card border-0 shadow-sm text-white mb-4"
        style={{
          background: "linear-gradient(135deg, #6f42c1, #8e6ac8)",
          borderRadius: "20px",
        }}
      >
        <div className="card-body p-4">
          <h2 className="fw-bold mb-2">
            Welcome Back, {employee.user?.name || "Employee"}
          </h2>

          <p className="mb-0 fs-5">Have a productive day at work.</p>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-xl-3 col-md-6">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body text-center p-4">
              <FiUser size={40} className="mb-3" style={{ color: "#6f42c1" }} />

              <h6 className="text-muted">Employee Name</h6>

              <h5 className="fw-bold mb-0">{employee.user?.name || "-"}</h5>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body text-center p-4">
              <FiBriefcase size={40} className="text-success mb-3" />

              <h6 className="text-muted">Department</h6>

              <h5 className="fw-bold mb-0">
                {employee.department?.name || "-"}
              </h5>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body text-center p-4">
              <FiCalendar size={40} className="text-warning mb-3" />

              <h6 className="text-muted">Joining Date</h6>

              <h5 className="fw-bold mb-0">
                {employee.joiningDate
                  ? new Date(employee.joiningDate).toLocaleDateString("en-IN")
                  : "-"}
              </h5>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body text-center p-4">
              <FiCheckCircle
                size={40}
                className={
                  employee.status === "active"
                    ? "text-success mb-3"
                    : "text-danger mb-3"
                }
              />

              <h6 className="text-muted">Employment Status</h6>

              <span
                className={`badge fs-6 px-3 py-2 ${
                  employee.status === "active" ? "bg-success" : "bg-danger"
                }`}
              >
                {employee.status === "active" ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-4">
        <div
          className="card-header text-white border-0 p-4"
          style={{
            backgroundColor: "#6f42c1",
          }}
        >
          <h4 className="mb-0 fw-bold">Employee Profile</h4>
        </div>

        <div className="card-body p-4">
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="d-flex align-items-center">
                <FiMail
                  className="me-3"
                  size={22}
                  style={{ color: "#6f42c1" }}
                />

                <div>
                  <small className="text-muted">Email</small>

                  <h6 className="mb-0">{employee.user?.email || "-"}</h6>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="d-flex align-items-center">
                <FiPhone className="text-success me-3" size={22} />

                <div>
                  <small className="text-muted">Phone</small>

                  <h6 className="mb-0">{employee.phone || "-"}</h6>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="d-flex align-items-center">
                <FiBriefcase className="text-warning me-3" size={22} />

                <div>
                  <small className="text-muted">Designation</small>

                  <h6 className="mb-0">{employee.designation || "-"}</h6>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="d-flex align-items-center">
                <FiDollarSign className="text-danger me-3" size={22} />

                <div>
                  <small className="text-muted">Salary</small>

                  <h6 className="mb-0">
                    {employee.salary !== undefined && employee.salary !== null
                      ? `₹${Number(employee.salary).toLocaleString("en-IN")}`
                      : "-"}
                  </h6>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="d-flex align-items-start">
                <FiMapPin
                  className="me-3 mt-1"
                  size={22}
                  style={{ color: "#6f42c1" }}
                />

                <div>
                  <small className="text-muted">Address</small>

                  <h6 className="mb-0">{employee.address || "-"}</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
