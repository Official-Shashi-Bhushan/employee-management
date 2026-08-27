export const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return "Email is required.";
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return "Please enter a valid email.";
  }

  return "";
};

export const validatePassword = (password) => {
  if (!password) {
    return "Password is required.";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }

  return "";
};

export const validateName = (name) => {
  if (!name || !name.trim()) {
    return "Name is required.";
  }

  if (name.trim().length < 3) {
    return "Name must be at least 3 characters.";
  }

  return "";
};

export const validatePhone = (phone) => {
  if (!phone || !phone.trim()) {
    return "Phone number is required.";
  }

  const phoneRegex = /^[0-9]{10}$/;

  if (!phoneRegex.test(phone.trim())) {
    return "Phone number must be 10 digits.";
  }

  return "";
};

export const validateRequired = (
  value,
  fieldName
) => {
  if (
    value === null ||
    value === undefined ||
    String(value).trim() === ""
  ) {
    return `${fieldName} is required.`;
  }

  return "";
};

export const validateSalary = (salary) => {
  if (
    salary === null ||
    salary === undefined ||
    salary === ""
  ) {
    return "Salary is required.";
  }

  if (Number.isNaN(Number(salary))) {
    return "Salary must be a valid number.";
  }

  if (Number(salary) < 0) {
    return "Salary cannot be negative.";
  }

  return "";
};

export const validateConfirmPassword = (
  password,
  confirmPassword
) => {
  if (!confirmPassword) {
    return "Confirm Password is required.";
  }

  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }

  return "";
};