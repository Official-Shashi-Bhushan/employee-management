import { useState } from "react";
import { FiEye, FiEyeOff, FiCheckCircle } from "react-icons/fi";
import api from "../../services/api";

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

    if (!formData.currentPassword) {
      newErrors.currentPassword = "Current password is required";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (
      formData.currentPassword &&
      formData.newPassword &&
      formData.currentPassword === formData.newPassword
    ) {
      newErrors.newPassword =
        "New password must be different from current password";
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

      await api.put("/profile/change-password", {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });

      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setErrors({});

      setShowCurrentPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);

      setShowSuccessModal(true);
    } catch (error) {
      console.error(
        "Change Password Error:",
        error.response?.data || error.message,
      );

      setApiError(error.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setShowSuccessModal(false);
  };

  return (
    <>
      <div className="container-fluid py-4 px-4">
        <div className="card border-0 shadow-sm rounded-4 w-100">
          <div
            className="card-header text-white p-4 rounded-top-4"
            style={{
              backgroundColor: "#6f42c1",
            }}
          >
            <h3 className="fw-bold mb-1">Change Password</h3>

            <p className="mb-0 opacity-75">Update your account password</p>
          </div>

          <div className="card-body p-4">
            {apiError && <div className="alert alert-danger">{apiError}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Current Password
                </label>

                <div className="input-group">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    name="currentPassword"
                    className={`form-control ${
                      errors.currentPassword ? "is-invalid" : ""
                    }`}
                    placeholder="Enter current password"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />

                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                    aria-label={
                      showCurrentPassword
                        ? "Hide current password"
                        : "Show current password"
                    }
                  >
                    {showCurrentPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                {errors.currentPassword && (
                  <div className="text-danger small mt-1">
                    {errors.currentPassword}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">New Password</label>

                <div className="input-group">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    name="newPassword"
                    className={`form-control ${
                      errors.newPassword ? "is-invalid" : ""
                    }`}
                    placeholder="Enter new password"
                    value={formData.newPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    aria-label={
                      showNewPassword
                        ? "Hide new password"
                        : "Show new password"
                    }
                  >
                    {showNewPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                {errors.newPassword && (
                  <div className="text-danger small mt-1">
                    {errors.newPassword}
                  </div>
                )}
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Confirm Password
                </label>

                <div className="input-group">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    className={`form-control ${
                      errors.confirmPassword ? "is-invalid" : ""
                    }`}
                    placeholder="Confirm new password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <div className="text-danger small mt-1">
                    {errors.confirmPassword}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="btn text-white px-4 py-2 fw-semibold"
                style={{
                  backgroundColor: "#6f42c1",
                  borderColor: "#6f42c1",
                }}
                disabled={loading}
              >
                {loading ? "Updating..." : "Change Password"}
              </button>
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
                  <h5 className="modal-title fw-bold">Password Changed</h5>

                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeModal}
                    aria-label="Close"
                  />
                </div>

                <div className="modal-body text-center px-4 py-4">
                  <div
                    className="d-flex align-items-center justify-content-center mx-auto mb-3 rounded-circle"
                    style={{
                      width: "75px",
                      height: "75px",
                      fontSize: "38px",
                      color: "#6f42c1",
                      backgroundColor: "rgba(111, 66, 193, 0.1)",
                    }}
                  >
                    <FiCheckCircle />
                  </div>

                  <h4 className="fw-bold mb-2">
                    Password Changed Successfully
                  </h4>

                  <p className="text-muted mb-0">
                    Your account password has been updated successfully.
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
                    onClick={closeModal}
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

export default ChangePassword;
