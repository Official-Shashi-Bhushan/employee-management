export const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export const formatCurrency = (amount) => {
  if (
    amount === null ||
    amount === undefined ||
    amount === ""
  ) {
    return "-";
  }

  return `₹ ${Number(amount).toLocaleString("en-IN")}`;
};

export const capitalizeFirstLetter = (value) => {
  if (!value) return "";

  return (
    value.charAt(0).toUpperCase() +
    value.slice(1).toLowerCase()
  );
};

export const isValidEmail = (email) => {
  if (!email) return false;

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email.trim()
  );
};

export const isValidPhone = (phone) => {
  if (!phone) return false;

  return /^[0-9]{10}$/.test(phone.trim());
};

export const getErrorMessage = (
  error,
  defaultMessage = "Something went wrong"
) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    defaultMessage
  );
};

export const getUser = () => {
  try {
    const user = localStorage.getItem("user");

    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};