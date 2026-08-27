import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f6fc",
      }}
    >
      <div className="text-center p-4">
        <h1
          className="fw-bold"
          style={{
            fontSize: "90px",
            color: "#6f42c1",
          }}
        >
          404
        </h1>

        <h2 className="fw-bold mb-3">Page Not Found</h2>

        <p className="text-muted mb-4">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/login"
          className="btn text-white px-4"
          style={{
            backgroundColor: "#6f42c1",
            borderColor: "#6f42c1",
          }}
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
