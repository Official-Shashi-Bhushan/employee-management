import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user } = useAuth();

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm px-4 py-3"
      style={{
        backgroundColor: "#6f42c1",
        color: "#ffffff",
      }}
    >
      <div className="container-fluid">
        <h4 className="mb-0 fw-semibold text-white">
          Employee Management System
        </h4>

        <div className="ms-auto d-flex align-items-center">
          <div className="text-end">
            <h6 className="mb-0 text-white">{user?.name || "User"}</h6>

            <small className="text-white-50 text-capitalize">
              {user?.role || ""}
            </small>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;