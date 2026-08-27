import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import Loader from "../../components/common/Loader";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    fetchDepartments();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEmployees();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, department, status]);

  const fetchDepartments = async () => {
    try {
      const response = await api.get("/departments");

      setDepartments(response.data?.data || []);
    } catch (error) {
      console.error("Department Error:", error);
    }
  };

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/employees", {
        params: {
          search: search.trim(),
          department,
          status,
        },
      });

      setEmployees(response.data?.data || []);
    } catch (error) {
      console.error("Employee Error:", error);

      setError(error.response?.data?.message || "Unable to load employees");

      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const openDeleteModal = (employee) => {
    setSelectedEmployee(employee);
    setDeleteError("");
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    if (deleteLoading) {
      return;
    }

    setShowDeleteModal(false);
    setSelectedEmployee(null);
    setDeleteError("");
  };

  const confirmDeleteEmployee = async () => {
    if (!selectedEmployee?._id) {
      return;
    }

    try {
      setDeleteLoading(true);
      setDeleteError("");

      await api.delete(`/employees/${selectedEmployee._id}`);

      setEmployees((prev) =>
        prev.filter((employee) => employee._id !== selectedEmployee._id),
      );

      setShowDeleteModal(false);
      setSelectedEmployee(null);
    } catch (error) {
      console.error("Delete Employee Error:", error);

      setDeleteError(
        error.response?.data?.message || "Unable to delete employee",
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setDepartment("");
    setStatus("");
  };

  return (
    <>
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1" style={{ color: "#6f42c1" }}>
              Employees
            </h2>

            <p className="text-muted mb-0">Manage company employees</p>
          </div>

          <Link
            to="/admin/employees/add"
            className="btn text-white"
            style={{
              backgroundColor: "#6f42c1",
              borderColor: "#6f42c1",
            }}
          >
            Add Employee
          </Link>
        </div>

        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-lg-4">
                <label className="form-label fw-semibold">Search</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name or email"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="col-lg-3">
                <label className="form-label fw-semibold">Department</label>

                <select
                  className="form-select"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                >
                  <option value="">All Departments</option>

                  {departments.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-lg-3">
                <label className="form-label fw-semibold">Status</label>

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

              <div className="col-lg-2 d-flex align-items-end">
                <button
                  type="button"
                  className="btn w-100"
                  style={{
                    color: "#6f42c1",
                    border: "1px solid #6f42c1",
                    backgroundColor: "transparent",
                  }}
                  onClick={resetFilters}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-0">
            {loading ? (
              <div className="py-5">
                <Loader />
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="px-4 py-3">Name</th>

                      <th className="py-3">Email</th>

                      <th className="py-3">Department</th>

                      <th className="py-3">Designation</th>

                      <th className="py-3">Status</th>

                      <th className="py-3" style={{ width: "180px" }}>
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {employees.length > 0 ? (
                      employees.map((employee) => (
                        <tr key={employee._id}>
                          <td className="px-4 fw-semibold">
                            {employee.user?.name || "-"}
                          </td>

                          <td>{employee.user?.email || "-"}</td>

                          <td>{employee.department?.name || "-"}</td>

                          <td>{employee.designation || "-"}</td>

                          <td>
                            <span
                              className={`badge ${
                                employee.status === "active"
                                  ? "bg-success"
                                  : "bg-danger"
                              }`}
                            >
                              {employee.status === "active"
                                ? "Active"
                                : "Inactive"}
                            </span>
                          </td>

                          <td>
                            <Link
                              to={`/admin/employees/edit/${employee._id}`}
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
                              onClick={() => openDeleteModal(employee)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center text-muted py-5">
                          No employees found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {showDeleteModal && (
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
                  <h5 className="modal-title fw-bold">Delete Employee</h5>

                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeDeleteModal}
                    disabled={deleteLoading}
                    aria-label="Close"
                  />
                </div>

                <div className="modal-body px-4">
                  {deleteError && (
                    <div className="alert alert-danger">{deleteError}</div>
                  )}

                  <div className="text-center">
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
                      Are you sure you want to delete this employee?
                    </h5>

                    <p className="text-muted mb-2">
                      Employee:
                      <strong className="ms-1">
                        {selectedEmployee?.user?.name || "Employee"}
                      </strong>
                    </p>

                    <p className="text-muted small mb-0">
                      This action cannot be undone.
                    </p>
                  </div>
                </div>

                <div className="modal-footer border-0 justify-content-center pb-4">
                  <button
                    type="button"
                    className="btn btn-light px-4"
                    onClick={closeDeleteModal}
                    disabled={deleteLoading}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger px-4"
                    onClick={confirmDeleteEmployee}
                    disabled={deleteLoading}
                  >
                    {deleteLoading ? "Deleting..." : "Delete Employee"}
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

export default Employees;
