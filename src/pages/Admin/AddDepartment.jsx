import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import api from "../../services/api";

const AddDepartment = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active",
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setApiError("");
  };

  const validateForm = () => {
    const newErrors = {};
    const departmentName = formData.name.trim();

    if (!departmentName) {
      newErrors.name = "Department name is required";
    } else if (departmentName.length < 2) {
      newErrors.name = "Department name must be at least 2 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setApiError("");

      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        status: formData.status,
      };

      await api.post("/departments", payload);

      setShowSuccessModal(true);
    } catch (error) {
      console.error(
        "Add Department Error:",
        error.response?.data || error.message,
      );

      const validationErrors = error.response?.data?.errors;

      if (Array.isArray(validationErrors) && validationErrors.length > 0) {
        setApiError(validationErrors.map((item) => item.msg).join(", "));
      } else {
        setApiError(
          error.response?.data?.message || "Unable to add department",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/admin/departments");
  };

  const handleModalDone = () => {
    setShowSuccessModal(false);
    navigate("/admin/departments");
  };

  return (
    <>
      <div className="container-fluid py-4 px-4">
        <div className="card border-0 shadow-sm rounded-4 w-100">
          <div
            className="text-white p-4"
            style={{
              backgroundColor: "#6f42c1",
              borderTopLeftRadius: "1rem",
              borderTopRightRadius: "1rem",
            }}
          >
            <h3 className="mb-1">Add Department</h3>

            <p className="mb-0">Create a new department</p>
          </div>

          <div className="card-body p-4">
            {apiError && (
              <div className="alert alert-danger">
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label
                  htmlFor="name"
                  className="form-label fw-semibold"
                >
                  Department Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  className={`form-control ${
                    errors.name ? "is-invalid" : ""
                  }`}
                  placeholder="Enter department name"
                  value={formData.name}
                  onChange={handleChange}
                />

                {errors.name && (
                  <div className="invalid-feedback">
                    {errors.name}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label
                  htmlFor="description"
                  className="form-label fw-semibold"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  rows="4"
                  name="description"
                  className="form-control"
                  placeholder="Enter department description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="status"
                  className="form-label fw-semibold"
                >
                  Status
                </label>

                <select
                  id="status"
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="active">Active</option>

                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div className="d-flex gap-2">
                <button
                  type="submit"
                  className="btn text-white px-4"
                  style={{
                    backgroundColor: "#6f42c1",
                    borderColor: "#6f42c1",
                  }}
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Department"}
                </button>

                <button
                  type="button"
                  className="btn px-4"
                  style={{
                    color: "#6f42c1",
                    border: "1px solid #6f42c1",
                    backgroundColor: "transparent",
                  }}
                  onClick={handleCancel}
                  disabled={loading}
                >
                  Cancel
                </button>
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
                  <h5 className="modal-title fw-bold">
                    Department Added
                  </h5>

                  <button
                    type="button"
                    className="btn-close"
                    onClick={handleModalDone}
                    aria-label="Close"
                  />
                </div>

                <div className="modal-body text-center px-4 py-4">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: "75px",
                      height: "75px",
                      fontSize: "38px",
                      backgroundColor: "rgba(32, 201, 151, 0.1)",
                      color: "#20c997",
                    }}
                  >
                    <FiCheckCircle />
                  </div>

                  <h4 className="fw-bold mb-2">
                    Department Added Successfully
                  </h4>

                  <p className="text-muted mb-0">
                    The department has been created successfully.
                  </p>
                </div>

                <div className="modal-footer border-0 justify-content-center pb-4">
                  <button
                    type="button"
                    className="btn text-white px-5"
                    style={{
                      backgroundColor: "#6f42c1",
                      borderColor: "#6f42c1",
                    }}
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

export default AddDepartment;