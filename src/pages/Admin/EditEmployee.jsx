import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import api from "../../services/api";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    phone: "",
    address: "",
    salary: "",
    joiningDate: "",
    status: "active",
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setPageLoading(true);
      setApiError("");

      const [departmentResponse, employeeResponse] = await Promise.all([
        api.get("/departments"),
        api.get(`/employees/${id}`),
      ]);

      setDepartments(departmentResponse.data?.data || []);

      const employee = employeeResponse.data?.data;

      if (!employee) {
        setApiError("Employee not found");
        return;
      }

      setFormData({
        name: employee.user?.name || "",
        email: employee.user?.email || "",
        department: employee.department?._id || "",
        designation: employee.designation || "",
        phone: employee.phone || "",
        address: employee.address || "",
        salary: employee.salary ?? "",
        joiningDate: employee.joiningDate
          ? employee.joiningDate.split("T")[0]
          : "",
        status: employee.status || "active",
        isActive: employee.user?.isActive ?? true,
      });
    } catch (error) {
      console.error(
        "Fetch Employee Error:",
        error.response?.data || error.message,
      );

      setApiError(error.response?.data?.message || "Unable to load employee");
    } finally {
      setPageLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const finalValue = name === "isActive" ? value === "true" : value;

    setFormData((prev) => ({
      ...prev,
      [name]: finalValue,
    }));

    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setApiError("");

      const payload = {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        designation: formData.designation.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        salary: Number(formData.salary),
      };

      await api.put(`/employees/${id}`, payload);

      setShowSuccessModal(true);
    } catch (error) {
      console.error(
        "Update Employee Error:",
        error.response?.data || error.message,
      );

      setApiError(error.response?.data?.message || "Unable to update employee");
    } finally {
      setLoading(false);
    }
  };

  const handleModalDone = () => {
    setShowSuccessModal(false);
    navigate("/admin/employees");
  };

  const handleCancel = () => {
    navigate("/admin/employees");
  };

  if (pageLoading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>

        <p className="text-muted mt-3 mb-0">Loading employee...</p>
      </div>
    );
  }

  return (
    <>
      <div className="container-fluid">
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-header bg-white border-0 p-4">
            <h3 className="fw-bold mb-1">Edit Employee</h3>

            <p className="text-muted mb-0">Update employee information</p>
          </div>

          <div className="card-body p-4">
            {apiError && (
              <div className="alert alert-danger" role="alert">
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Name</label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter employee name"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Email</label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Department</label>

                  <select
                    name="department"
                    className="form-select"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Department</option>

                    {departments.map((department) => (
                      <option key={department._id} value={department._id}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Designation</label>

                  <input
                    type="text"
                    name="designation"
                    className="form-control"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="Enter designation"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Phone</label>

                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    maxLength="10"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Salary</label>

                  <input
                    type="number"
                    name="salary"
                    className="form-control"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="Enter salary"
                    min="0"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Joining Date</label>

                  <input
                    type="date"
                    name="joiningDate"
                    className="form-control"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Status</label>

                  <select
                    name="status"
                    className="form-select"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="active">Active</option>

                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Account Status
                  </label>

                  <select
                    name="isActive"
                    className="form-select"
                    value={String(formData.isActive)}
                    onChange={handleChange}
                  >
                    <option value="true">Active</option>

                    <option value="false">Inactive</option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Address</label>

                  <textarea
                    rows="3"
                    name="address"
                    className="form-control"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter address"
                    required
                  />
                </div>

                <div className="col-12 mt-4">
                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary px-4"
                      disabled={loading}
                    >
                      {loading ? "Updating..." : "Update Employee"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary px-4"
                      onClick={handleCancel}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {showSuccessModal && (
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
                  <h5 className="modal-title fw-bold">Employee Updated</h5>

                  <button
                    type="button"
                    className="btn-close"
                    onClick={handleModalDone}
                    aria-label="Close"
                  />
                </div>

                <div className="modal-body text-center px-4 py-4">
                  <div
                    className="d-flex align-items-center justify-content-center mx-auto mb-3 rounded-circle bg-success bg-opacity-10 text-success"
                    style={{
                      width: "75px",
                      height: "75px",
                      fontSize: "38px",
                    }}
                  >
                    <FiCheckCircle />
                  </div>

                  <h4 className="fw-bold mb-2">
                    Employee Updated Successfully
                  </h4>

                  <p className="text-muted mb-0">
                    The employee information has been updated successfully.
                  </p>
                </div>

                <div className="modal-footer border-0 justify-content-center pb-4">
                  <button
                    type="button"
                    className="btn btn-primary px-5"
                    onClick={handleModalDone}
                  >
                    Done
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

export default EditEmployee;
