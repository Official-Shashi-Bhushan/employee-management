import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const EditDepartment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        const response = await api.get(`/departments/${id}`);

        const department = response.data.data;

        setFormData({
          name: department.name || "",
          description: department.description || "",
          status: department.status || "active",
        });
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load department");
      } finally {
        setPageLoading(false);
      }
    };

    fetchDepartment();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Department name is required");
      return;
    }

    try {
      setLoading(true);

      await api.put(`/departments/${id}`, {
        name: formData.name.trim(),
        description: formData.description.trim(),
        status: formData.status,
      });

      alert("Department updated successfully");

      navigate("/admin/departments");
    } catch (error) {
      setError(error.response?.data?.message || "Unable to update department");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="container-fluid py-4">
        <h5>Loading department...</h5>
      </div>
    );
  }

  return (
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
          <h3 className="mb-1">Edit Department</h3>
          <p className="mb-0">Update department information</p>
        </div>

        <div className="card-body p-4">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Department Name</label>

              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Description</label>

              <textarea
                name="description"
                rows="4"
                className="form-control"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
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
                {loading ? "Updating..." : "Update Department"}
              </button>

              <button
                type="button"
                className="btn px-4"
                style={{
                  color: "#6f42c1",
                  border: "1px solid #6f42c1",
                  backgroundColor: "transparent",
                }}
                onClick={() => navigate("/admin/departments")}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditDepartment;
