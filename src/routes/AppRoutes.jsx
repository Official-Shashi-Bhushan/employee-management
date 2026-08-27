import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "../components/auth/ProtectedRoute";

import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";
import EmployeeLayout from "../layouts/EmployeeLayout";

import Login from "../pages/Login/Login";

import AdminDashboard from "../pages/Admin/Dashboard";
import Employees from "../pages/Admin/Employees";
import AddEmployee from "../pages/Admin/AddEmployee";
import EditEmployee from "../pages/Admin/EditEmployee";
import Departments from "../pages/Admin/Departments";
import AddDepartment from "../pages/Admin/AddDepartment";
import EditDepartment from "../pages/Admin/EditDepartment";

import EmployeeDashboard from "../pages/Employee/Dashboard";
import Profile from "../pages/Employee/Profile";
import ChangePassword from "../pages/Employee/ChangePassword";

import Unauthorized from "../pages/Unauthorized";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<AdminDashboard />} />

        <Route path="employees" element={<Employees />} />

        <Route path="employees/add" element={<AddEmployee />} />

        <Route path="employees/edit/:id" element={<EditEmployee />} />

        <Route path="departments" element={<Departments />} />

        <Route path="departments/add" element={<AddDepartment />} />

        <Route path="departments/edit/:id" element={<EditDepartment />} />
      </Route>

      <Route
        path="/employee"
        element={
          <ProtectedRoute allowedRoles={["employee"]}>
            <EmployeeLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<EmployeeDashboard />} />

        <Route path="profile" element={<Profile />} />

        <Route path="change-password" element={<ChangePassword />} />
      </Route>

      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
