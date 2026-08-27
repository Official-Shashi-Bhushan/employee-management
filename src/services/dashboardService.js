import api from "./api";

const dashboardService = {
  getAdminDashboardStats: async () => {
    const response = await api.get("/dashboard/admin");

    return response.data?.data || {};
  },

  getEmployeeDashboard: async () => {
    const response = await api.get("/dashboard/employee");

    return response.data?.data || null;
  },

  getRecentEmployees: async () => {
    const response = await api.get("/dashboard/admin");

    return response.data?.data?.recentEmployees || [];
  },
};

export default dashboardService;