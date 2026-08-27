import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import useAuth from "../hooks/useAuth";

const AdminLayout = () => {
  const { user } = useAuth();

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar />

      <div className="flex-grow-1">
        <header className="bg-white border-bottom shadow-sm px-4 py-3">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 className="fw-bold mb-0 text-dark">
                Employee Management System
              </h4>

              <small className="text-muted">Admin Dashboard</small>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div className="text-end">
                <small className="text-muted d-block">Welcome</small>

                <span className="fw-semibold text-dark">
                  {user?.name || "Admin"}
                </span>
              </div>

              <div
                className="text-white rounded-circle d-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: "42px",
                  height: "42px",
                  backgroundColor: "#6f42c1",
                }}
              >
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
            </div>
          </div>
        </header>

        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
