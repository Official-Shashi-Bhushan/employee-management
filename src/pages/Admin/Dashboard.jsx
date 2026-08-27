import { useEffect, useState } from "react";
import dashboardService from "../../services/dashboardService";
import Loader from "../../components/common/Loader";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    inactiveEmployees: 0,
    totalDepartments: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await dashboardService.getAdminDashboardStats();

        setStats({
          totalEmployees: data?.totalEmployees ?? 0,
          activeEmployees: data?.activeEmployees ?? 0,
          inactiveEmployees: data?.inactiveEmployees ?? 0,
          totalDepartments: data?.totalDepartments ?? 0,
        });
      } catch (error) {
        console.error("Dashboard Error:", error);

        setError(error.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold mb-1" style={{ color: "#6f42c1" }}>
          Admin Dashboard
        </h2>

        <p className="text-muted mb-0">Employee Management Overview</p>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="row g-4">
        <div className="col-xl-3 col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 text-center">
              <h6 className="text-muted mb-3">Total Employees</h6>

              <h2 className="fw-bold mb-0" style={{ color: "#6f42c1" }}>
                {stats.totalEmployees}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 text-center">
              <h6 className="text-muted mb-3">Active Employees</h6>

              <h2 className="fw-bold mb-0" style={{ color: "#20c997" }}>
                {stats.activeEmployees}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 text-center">
              <h6 className="text-muted mb-3">Inactive Employees</h6>

              <h2 className="fw-bold mb-0" style={{ color: "#dc3545" }}>
                {stats.inactiveEmployees}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 text-center">
              <h6 className="text-muted mb-3">Total Departments</h6>

              <h2 className="fw-bold mb-0" style={{ color: "#6f42c1" }}>
                {stats.totalDepartments}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
