import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiEye,
  FiEyeOff,
  FiCheckCircle,
} from "react-icons/fi";
import api from "../../services/api";
const AddEmployee = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    designation: "",
    phone: "",
    address: "",
    salary: "",
    joiningDate: "",
    status: "active",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [departmentLoading, setDepartmentLoading] =
    useState(true);
  const [showSuccessModal, setShowSuccessModal] =
    useState(false);
  const [apiError, setApiError] = useState("");
  useEffect(() => {
    fetchDepartments();
  }, []);
  const fetchDepartments = async () => {
    try {
      setDepartmentLoading(true);
      const response = await api.get("/departments");
      setDepartments(response.data?.data || []);
    } catch (error) {
      console.error("Department Error:", error);
      setDepartments([]);
    } finally {
      setDepartmentLoading(false);
    }
  };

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

    if (!formData.name.trim()) {
      newErrors.name = "Employee name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    if (!formData.department) {
      newErrors.department = "Department is required";
    }

    if (!formData.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (
      !/^[0-9]{10}$/.test(formData.phone.trim())
    ) {
      newErrors.phone =
        "Phone number must be 10 digits";
    }

    if (
      formData.salary === "" ||
      Number(formData.salary) < 0
    ) {
      newErrors.salary = "Enter a valid salary";
    }

    if (!formData.joiningDate) {
      newErrors.joiningDate =
        "Joining date is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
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
        email: formData.email
          .trim()
          .toLowerCase(),
        password: formData.password,
        department: formData.department,
        designation: formData.designation.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        salary: Number(formData.salary),
        joiningDate: formData.joiningDate,
        status: formData.status,
      };

      await api.post("/employees", payload);

      setShowSuccessModal(true);
    } catch (error) {
      console.error(
        "Add Employee Error:",
        error.response?.data || error.message
      );

      setApiError(
        error.response?.data?.message ||
          "Unable to add employee"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/admin/employees");
  };

  const handleModalDone = () => {
    setShowSuccessModal(false);
    navigate("/admin/employees");
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-header bg-white border-0 p-4">
                <h3 className="fw-bold mb-1">
                  Add Employee
                </h3>

                <p className="text-muted mb-0">
                  Create a new employee account
                </p>
              </div>

              <div className="card-body p-4">
                {apiError && (
                  <div
                    className="alert alert-danger"
                    role="alert"
                  >
                    {apiError}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Employee Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        className={`form-control ${
                          errors.name
                            ? "is-invalid"
                            : ""
                        }`}
                        placeholder="Enter employee name"
                        value={formData.name}
                        onChange={handleChange}
                      />

                      {errors.name && (
                        <div className="invalid-feedback">
                          {errors.name}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Email
                      </label>

                      <input
                        type="email"
                        name="email"
                        className={`form-control ${
                          errors.email
                            ? "is-invalid"
                            : ""
                        }`}
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handleChange}
                      />

                      {errors.email && (
                        <div className="invalid-feedback">
                          {errors.email}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Password
                      </label>

                      <div className="input-group">
                        <input
                          type={
                            showPassword
                              ? "text"
                              : "password"
                          }
                          name="password"
                          className={`form-control ${
                            errors.password
                              ? "is-invalid"
                              : ""
                          }`}
                          placeholder="Enter password"
                          value={formData.password}
                          onChange={handleChange}
                        />

                        <button
                          className="btn btn-outline-secondary"
                          type="button"
                          onClick={() =>
                            setShowPassword(
                              (prev) => !prev
                            )
                          }
                          aria-label={
                            showPassword
                              ? "Hide password"
                              : "Show password"
                          }
                        >
                          {showPassword ? (
                            <FiEyeOff />
                          ) : (
                            <FiEye />
                          )}
                        </button>
                      </div>

                      {errors.password && (
                        <div className="text-danger small mt-1">
                          {errors.password}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Department
                      </label>

                      <select
                        name="department"
                        className={`form-select ${
                          errors.department
                            ? "is-invalid"
                            : ""
                        }`}
                        value={formData.department}
                        onChange={handleChange}
                        disabled={departmentLoading}
                      >
                        <option value="">
                          {departmentLoading
                            ? "Loading Departments..."
                            : "Select Department"}
                        </option>

                        {departments.map(
                          (department) => (
                            <option
                              key={department._id}
                              value={department._id}
                            >
                              {department.name}
                            </option>
                          )
                        )}
                      </select>

                      {errors.department && (
                        <div className="invalid-feedback">
                          {errors.department}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Designation
                      </label>

                      <input
                        type="text"
                        name="designation"
                        className={`form-control ${
                          errors.designation
                            ? "is-invalid"
                            : ""
                        }`}
                        placeholder="Enter designation"
                        value={formData.designation}
                        onChange={handleChange}
                      />

                      {errors.designation && (
                        <div className="invalid-feedback">
                          {errors.designation}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Phone
                      </label>

                      <input
                        type="text"
                        name="phone"
                        maxLength="10"
                        className={`form-control ${
                          errors.phone
                            ? "is-invalid"
                            : ""
                        }`}
                        placeholder="Enter 10 digit phone number"
                        value={formData.phone}
                        onChange={handleChange}
                      />

                      {errors.phone && (
                        <div className="invalid-feedback">
                          {errors.phone}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Salary
                      </label>

                      <input
                        type="number"
                        name="salary"
                        min="0"
                        className={`form-control ${
                          errors.salary
                            ? "is-invalid"
                            : ""
                        }`}
                        placeholder="Enter salary"
                        value={formData.salary}
                        onChange={handleChange}
                      />

                      {errors.salary && (
                        <div className="invalid-feedback">
                          {errors.salary}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Joining Date
                      </label>

                      <input
                        type="date"
                        name="joiningDate"
                        className={`form-control ${
                          errors.joiningDate
                            ? "is-invalid"
                            : ""
                        }`}
                        value={formData.joiningDate}
                        onChange={handleChange}
                      />

                      {errors.joiningDate && (
                        <div className="invalid-feedback">
                          {errors.joiningDate}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Status
                      </label>

                      <select
                        name="status"
                        className="form-select"
                        value={formData.status}
                        onChange={handleChange}
                      >
                        <option value="active">
                          Active
                        </option>

                        <option value="inactive">
                          Inactive
                        </option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        Address
                      </label>

                      <textarea
                        rows="3"
                        name="address"
                        className={`form-control ${
                          errors.address
                            ? "is-invalid"
                            : ""
                        }`}
                        placeholder="Enter address"
                        value={formData.address}
                        onChange={handleChange}
                      />

                      {errors.address && (
                        <div className="invalid-feedback">
                          {errors.address}
                        </div>
                      )}
                    </div>

                    <div className="col-12 mt-4">
                      <div className="d-flex gap-2">
                        <button
                          type="submit"
                          className="btn btn-primary px-4"
                          disabled={loading}
                        >
                          {loading
                            ? "Saving..."
                            : "Save Employee"}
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
                    Employee Added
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
                    Employee Added Successfully
                  </h4>

                  <p className="text-muted mb-0">
                    The employee account has been
                    created successfully.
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

export default AddEmployee;