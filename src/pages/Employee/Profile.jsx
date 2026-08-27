import { useEffect, useState } from "react";

import api from "../../services/api";

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    designation: "",
    department: "",
    salary: "",
    joiningDate: "",
    status: "",
  });

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      setError("");

      const response = await api.get("/profile");

      const employee = response.data?.data;

      if (!employee) {
        setError("Profile not found");

        return;
      }

      setProfile({
        name: employee.user?.name || "",
        email: employee.user?.email || "",
        phone: employee.phone || "",
        address: employee.address || "",
        designation: employee.designation || "",
        department: employee.department?.name || "",
        salary: employee.salary ?? "",
        joiningDate: employee.joiningDate
          ? employee.joiningDate.split("T")[0]
          : "",
        status: employee.status || "",
      });
    } catch (error) {
      console.error("Profile Error:", error);

      setError(error.response?.data?.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!profile.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!profile.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
      newErrors.email = "Enter a valid email";
    }

    if (!profile.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(profile.phone.trim())) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (!profile.address.trim()) {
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
      setSaving(true);

      setMessage("");

      setError("");

      const response = await api.put("/profile", {
        name: profile.name.trim(),
        email: profile.email.trim().toLowerCase(),
        phone: profile.phone.trim(),
        address: profile.address.trim(),
      });

      setMessage(response.data?.message || "Profile updated successfully");

      await fetchProfile();
    } catch (error) {
      console.error("Update Profile Error:", error);

      setError(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div
          className="spinner-border"
          role="status"
          style={{ color: "#6f42c1" }}
        />

        <h5 className="text-muted mt-3">Loading profile...</h5>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">My Profile</h2>

        <p className="text-muted mb-0">
          View and update your personal information
        </p>
      </div>

      {message && <div className="alert alert-success">{message}</div>}

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        <div className="col-xl-9 col-lg-10">
          <div className="card border-0 shadow-sm rounded-4">
            <div
              className="card-header text-white border-0 p-4 rounded-top-4"
              style={{
                backgroundColor: "#6f42c1",
              }}
            >
              <h4 className="fw-bold mb-0">Profile Information</h4>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Name</label>

                    <input
                      type="text"
                      name="name"
                      className={`form-control ${
                        errors.name ? "is-invalid" : ""
                      }`}
                      value={profile.name}
                      onChange={handleChange}
                    />

                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email</label>

                    <input
                      type="email"
                      name="email"
                      className={`form-control ${
                        errors.email ? "is-invalid" : ""
                      }`}
                      value={profile.email}
                      onChange={handleChange}
                    />

                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Phone</label>

                    <input
                      type="text"
                      name="phone"
                      maxLength="10"
                      className={`form-control ${
                        errors.phone ? "is-invalid" : ""
                      }`}
                      value={profile.phone}
                      onChange={handleChange}
                    />

                    {errors.phone && (
                      <div className="invalid-feedback">{errors.phone}</div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Designation
                    </label>

                    <input
                      type="text"
                      className="form-control bg-light"
                      value={profile.designation}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Department</label>

                    <input
                      type="text"
                      className="form-control bg-light"
                      value={profile.department}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Joining Date
                    </label>

                    <input
                      type="date"
                      className="form-control bg-light"
                      value={profile.joiningDate}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Employment Status
                    </label>

                    <input
                      type="text"
                      className="form-control bg-light text-capitalize"
                      value={profile.status}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Salary</label>

                    <input
                      type="text"
                      className="form-control bg-light"
                      value={
                        profile.salary !== ""
                          ? `₹ ${Number(profile.salary).toLocaleString(
                              "en-IN",
                            )}`
                          : ""
                      }
                      disabled
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">Address</label>

                    <textarea
                      name="address"
                      rows="3"
                      className={`form-control ${
                        errors.address ? "is-invalid" : ""
                      }`}
                      value={profile.address}
                      onChange={handleChange}
                    />

                    {errors.address && (
                      <div className="invalid-feedback">{errors.address}</div>
                    )}
                  </div>

                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn text-white px-4"
                      style={{
                        backgroundColor: "#6f42c1",
                        borderColor: "#6f42c1",
                      }}
                      disabled={saving}
                    >
                      {saving ? "Updating..." : "Update Profile"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
