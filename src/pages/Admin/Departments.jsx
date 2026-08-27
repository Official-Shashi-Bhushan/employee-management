import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import Loader from "../../components/common/Loader";

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/departments");

      setDepartments(response.data?.data || []);
    } catch (error) {
      console.error("Department Error:", error);

      setError(error.response?.data?.message || "Unable to load departments");
    } finally {
      setLoading(false);
    }
  };

  const openDeleteModal = (department) => {
    setSelectedDepartment(department);
    setDeleteError("");
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    if (deleteLoading) return;

    setShowDeleteModal(false);
    setSelectedDepartment(null);
    setDeleteError("");
  };

  const confirmDeleteDepartment = async () => {
    if (!selectedDepartment?._id) return;

    try {
      setDeleteLoading(true);
      setDeleteError("");

      await api.delete(`/departments/${selectedDepartment._id}`);

      setDepartments((prev) =>
        prev.filter((department) => department._id !== selectedDepartment._id),
      );

      closeDeleteModal();
    } catch (error) {
      console.error("Delete Department Error:", error);

      setDeleteError(
        error.response?.data?.message || "Unable to delete department",
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  const filteredDepartments = departments.filter((department) => {
    const matchesSearch = department.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus = !status || department.status === status;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1" style={{ color: "#6f42c1" }}>
              Departments
            </h2>

            <p className="text-muted mb-0">Manage company departments</p>
          </div>

          <Link
            to="/admin/departments/add"
            className="btn text-white"
            style={{
              backgroundColor: "#6f42c1",
              borderColor: "#6f42c1",
            }}
          >
            Add Department
          </Link>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-8">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search department by name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="">All Status</option>

                  <option value="active">Active</option>

                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3">Name</th>

                    <th className="py-3">Description</th>

                    <th className="py-3">Status</th>

                    <th
                      className="py-3"
                      style={{
                        width: "180px",
                      }}
                    >
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredDepartments.length > 0 ? (
                    filteredDepartments.map((department) => (
                      <tr key={department._id}>
                        <td className="px-4 fw-semibold">{department.name}</td>

                        <td>{department.description || "-"}</td>

                        <td>
                          <span
                            className={`badge ${
                              department.status === "active"
                                ? "bg-success"
                                : "bg-danger"
                            }`}
                          >
                            {department.status === "active"
                              ? "Active"
                              : "Inactive"}
                          </span>
                        </td>

                        <td>
                          <Link
                            to={`/admin/departments/edit/${department._id}`}
                            className="btn btn-sm me-2 text-white"
                            style={{
                              backgroundColor: "#6f42c1",
                              borderColor: "#6f42c1",
                            }}
                          >
                            Edit
                          </Link>

                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => openDeleteModal(department)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center text-muted py-5">
                        No departments found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            aria-modal="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow rounded-4">
                <div className="modal-header border-0">
                  <h5 className="modal-title fw-bold">Delete Department</h5>

                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeDeleteModal}
                    disabled={deleteLoading}
                  />
                </div>

                <div className="modal-body text-center">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 fw-bold"
                    style={{
                      width: "70px",
                      height: "70px",
                      fontSize: "32px",
                      backgroundColor: "rgba(220, 53, 69, 0.1)",
                      color: "#dc3545",
                    }}
                  >
                    !
                  </div>

                  <h5 className="fw-bold mb-3">
                    Are you sure you want to delete this department?
                  </h5>

                  <p className="text-muted">
                    Department:
                    <strong className="ms-1">{selectedDepartment?.name}</strong>
                  </p>

                  <p className="text-muted small">
                    This action cannot be undone.
                  </p>

                  {deleteError && (
                    <div className="alert alert-danger mb-0">{deleteError}</div>
                  )}
                </div>

                <div className="modal-footer border-0 justify-content-center pb-4">
                  <button
                    type="button"
                    className="btn px-4"
                    style={{
                      color: "#6f42c1",
                      border: "1px solid #6f42c1",
                      backgroundColor: "transparent",
                    }}
                    onClick={closeDeleteModal}
                    disabled={deleteLoading}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger px-4"
                    onClick={confirmDeleteDepartment}
                    disabled={deleteLoading}
                  >
                    {deleteLoading ? "Deleting..." : "Delete Department"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
};

export default Departments;
