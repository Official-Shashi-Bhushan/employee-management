export const USER_ROLES = {
  ADMIN: "admin",
  EMPLOYEE: "employee",
};

export const EMPLOYEE_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

export const DEPARTMENT_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

export const ROUTES = {
  LOGIN: "/login",

  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_EMPLOYEES: "/admin/employees",
  ADMIN_ADD_EMPLOYEE: "/admin/employees/add",
  ADMIN_DEPARTMENTS: "/admin/departments",
  ADMIN_ADD_DEPARTMENT: "/admin/departments/add",

  EMPLOYEE_DASHBOARD: "/employee/dashboard",
  EMPLOYEE_PROFILE: "/employee/profile",
  EMPLOYEE_CHANGE_PASSWORD:
    "/employee/change-password",

  UNAUTHORIZED: "/unauthorized",
};

export const API_ENDPOINTS = {
  LOGIN: "/auth/login",

  ADMIN_DASHBOARD: "/dashboard/admin",
  EMPLOYEE_DASHBOARD: "/dashboard/employee",

  EMPLOYEES: "/employees",
  DEPARTMENTS: "/departments",

  PROFILE: "/profile",
  CHANGE_PASSWORD: "/profile/change-password",
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
};