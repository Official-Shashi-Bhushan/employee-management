import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
      }}
    >
      <div className="text-center">
        <h1 className="display-4" style={{ color: "#6f42c1" }}>
          403
        </h1>

        <h3>Access Denied</h3>

        <p className="text-muted">
          You are not authorized to access this page.
        </p>

        <Link
          to="/"
          className="btn text-white"
          style={{
            backgroundColor: "#6f42c1",
            borderColor: "#6f42c1",
          }}
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
