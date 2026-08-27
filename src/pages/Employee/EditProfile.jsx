import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const EditProfile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/profile");
        const employee = response.data?.data;

        setFormData({
          name: employee?.user?.name || "",
          email: employee?.user?.email || "",
          phone: employee?.phone || "",
          address: employee?.address || "",
        });
      } catch (error) {
        console.error("Profile Error:", error);

        setError(error.response?.data?.message || "Unable to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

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
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Phone number must be 10 digits";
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
      setUpdating(true);

      const response = await api.put("/profile", {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      });

      alert(response.data?.message || "Profile updated successfully");

      navigate("/employee/profile");
    } catch (error) {
      console.error("Update Profile Error:", error);

      alert(error.response?.data?.message || "Unable to update profile");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />

        <p className="text-muted mt-3 mb-0">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-header bg-primary text-white border-0 p-4 rounded-top-4">
              <h3 className="fw-bold mb-1">Edit Profile</h3>

              <p className="mb-0 opacity-75">
                Update your personal information
              </p>
            </div>

            <div className="card-body p-4">
              {error && <div className="alert alert-danger">{error}</div>}

              {!error && (
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Name</label>

                      <input
                        type="text"
                        name="name"
                        className={`form-control ${
                          errors.name ? "is-invalid" : ""
                        }`}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                      />

                      {errors.name && (
                        <div className="invalid-feedback">{errors.name}</div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Email</label>

                      <input
                        type="email"
                        name="email"
                        className={`form-control ${
                          errors.email ? "is-invalid" : ""
                        }`}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                      />

                      {errors.email && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Phone</label>

                      <input
                        type="text"
                        name="phone"
                        maxLength="10"
                        className={`form-control ${
                          errors.phone ? "is-invalid" : ""
                        }`}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                      />

                      {errors.phone && (
                        <div className="invalid-feedback">{errors.phone}</div>
                      )}
                    </div>

                    <div className="col-12 mb-4">
                      <label className="form-label fw-semibold">Address</label>

                      <textarea
                        rows="4"
                        name="address"
                        className={`form-control ${
                          errors.address ? "is-invalid" : ""
                        }`}
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter your address"
                      />

                      {errors.address && (
                        <div className="invalid-feedback">{errors.address}</div>
                      )}
                    </div>

                    <div className="col-12">
                      <div className="d-flex gap-2">
                        <button
                          type="submit"
                          className="btn btn-primary px-4"
                          disabled={updating}
                        >
                          {updating ? "Updating..." : "Update Profile"}
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-secondary px-4"
                          disabled={updating}
                          onClick={() => navigate("/employee/profile")}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
