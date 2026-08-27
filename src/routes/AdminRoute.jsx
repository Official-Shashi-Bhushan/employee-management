import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Unauthorized = () => {
  const { user } = useAuth();

  const homePath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "employee"
        ? "/employee/dashboard"
        : "/login";

  return (
    <div
      className="d-flex justify-content-center align-items-center bg-light"
      style={{ minHeight: "100vh" }}
    >
      <div className="text-center p-4">
        <h1 className="fw-bold text-danger" style={{ fontSize: "90px" }}>
          403
        </h1>

        <h2 className="fw-bold mb-3">Access Denied</h2>

        <p className="text-muted mb-4">
          You are not authorized to access this page.
        </p>

        <Link to={homePath} className="btn btn-primary px-4">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
