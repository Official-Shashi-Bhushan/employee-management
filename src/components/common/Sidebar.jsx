import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const { user, logout } = useAuth();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const isAdmin = user?.role === "admin";
  const isEmployee = user?.role === "employee";

  const linkClass = ({ isActive }) =>
    `nav-link d-flex align-items-center gap-3 px-3 py-3 rounded-3 mb-2 ${
      isActive ? "text-white shadow-sm" : "text-white-50"
    }`;

  const openLogoutModal = () => {
    setShowLogoutModal(true);
  };

  const closeLogoutModal = () => {
    setShowLogoutModal(false);
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    logout();
  };

  return (
    <>
      <aside
        className="text-white d-flex flex-column p-3 shadow"
        style={{
          width: "270px",
          minWidth: "270px",
          minHeight: "100vh",
          backgroundColor: "#212529",
        }}
      >
        <div className="d-flex align-items-center gap-3 px-2 py-3 mb-3">
          <div
            className="rounded-3 d-flex align-items-center justify-content-center fw-bold fs-4 shadow-sm"
            style={{
              width: "48px",
              height: "48px",
              minWidth: "48px",
              backgroundColor: "#6f42c1",
            }}
          >
            E
          </div>

          <div className="overflow-hidden">
            <h4 className="fw-bold mb-0">EMS</h4>

            <small className="text-white-50">Employee Management</small>
          </div>
        </div>

        <div className="bg-secondary bg-opacity-25 rounded-4 p-3 mb-4">
          <div className="d-flex align-items-center gap-3">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center fw-bold fs-5"
              style={{
                width: "45px",
                height: "45px",
                minWidth: "45px",
                backgroundColor: "#6f42c1",
              }}
            >
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="overflow-hidden">
              <div className="fw-semibold text-truncate">
                {user?.name || "User"}
              </div>

              <small className="text-white-50 text-capitalize">
                {isAdmin ? "Administrator" : isEmployee ? "Employee" : ""}
              </small>
            </div>
          </div>
        </div>

        <small
          className="text-white-50 fw-semibold px-3 mb-2"
          style={{
            letterSpacing: "1px",
            fontSize: "11px",
          }}
        >
          MAIN MENU
        </small>

        <nav className="nav flex-column flex-grow-1">
          {isAdmin && (
            <>
              <NavLink
                to="/admin/dashboard"
                className={linkClass}
                style={({ isActive }) =>
                  isActive
                    ? {
                        backgroundColor: "#6f42c1",
                      }
                    : undefined
                }
              >
                <span className="fs-5">▣</span>
                <span>Dashboard</span>
              </NavLink>

              <NavLink
                to="/admin/employees"
                className={linkClass}
                style={({ isActive }) =>
                  isActive
                    ? {
                        backgroundColor: "#6f42c1",
                      }
                    : undefined
                }
              >
                <span className="fs-5">♙</span>
                <span>Employees</span>
              </NavLink>

              <NavLink
                to="/admin/departments"
                className={linkClass}
                style={({ isActive }) =>
                  isActive
                    ? {
                        backgroundColor: "#6f42c1",
                      }
                    : undefined
                }
              >
                <span className="fs-5">▦</span>
                <span>Departments</span>
              </NavLink>
            </>
          )}

          {isEmployee && (
            <>
              <NavLink
                to="/employee/dashboard"
                className={linkClass}
                style={({ isActive }) =>
                  isActive
                    ? {
                        backgroundColor: "#6f42c1",
                      }
                    : undefined
                }
              >
                <span className="fs-5">▣</span>
                <span>Dashboard</span>
              </NavLink>

              <NavLink
                to="/employee/profile"
                className={linkClass}
                style={({ isActive }) =>
                  isActive
                    ? {
                        backgroundColor: "#6f42c1",
                      }
                    : undefined
                }
              >
                <span className="fs-5">♙</span>
                <span>My Profile</span>
              </NavLink>

              <NavLink
                to="/employee/change-password"
                className={linkClass}
                style={({ isActive }) =>
                  isActive
                    ? {
                        backgroundColor: "#6f42c1",
                      }
                    : undefined
                }
              >
                <span className="fs-5">🔒</span>
                <span>Change Password</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="border-top border-secondary pt-3 mt-3">
          <button
            type="button"
            className="btn w-100 d-flex align-items-center justify-content-center gap-2 py-2 rounded-3 fw-semibold"
            style={{
              color: "#dc3545",
              border: "1px solid #dc3545",
              backgroundColor: "transparent",
            }}
            onClick={openLogoutModal}
          >
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {showLogoutModal && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg rounded-4">
                <div className="modal-header border-0">
                  <h5 className="modal-title fw-bold">Confirm Logout</h5>

                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeLogoutModal}
                    aria-label="Close"
                  />
                </div>

                <div className="modal-body text-center px-4 py-4">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 fw-bold"
                    style={{
                      width: "70px",
                      height: "70px",
                      fontSize: "32px",
                      backgroundColor: "rgba(111, 66, 193, 0.1)",
                      color: "#6f42c1",
                    }}
                  >
                    !
                  </div>

                  <h5 className="fw-bold mb-2">
                    Are you sure you want to logout?
                  </h5>

                  <p className="text-muted mb-0">
                    You will need to login again to access your account.
                  </p>
                </div>

                <div className="modal-footer border-0 justify-content-center pb-4">
                  <button
                    type="button"
                    className="btn btn-light px-4"
                    onClick={closeLogoutModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="btn text-white px-4"
                    style={{
                      backgroundColor: "#6f42c1",
                      borderColor: "#6f42c1",
                    }}
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show" />
        </>
      )}
    </>
  );
};

export default Sidebar;
