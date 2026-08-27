import api from "./api";

const authService = {
  login: async (credentials) => {
    const response = await api.post(
      "/auth/login",
      credentials
    );

    return response.data;
  },

  getProfile: async () => {
    const response = await api.get("/profile");

    return response.data;
  },

  changePassword: async (passwordData) => {
    const response = await api.put(
      "/profile/change-password",
      passwordData
    );

    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put(
      "/profile",
      profileData
    );

    return response.data;
  },
};

export default authService;