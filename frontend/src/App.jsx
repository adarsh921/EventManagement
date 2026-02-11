import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import VendorDashboard from "./pages/VendorDashboard";
import UserDashboard from "./pages/UserDashboard";
import MaintainUser from "./pages/MaintainUser";
import MaintainVendor from "./pages/MaintainVendor";
import AddUser from "./pages/AddUser";
import UpdateUser from "./pages/UpdateUser";
import AddVendor from "./pages/AddVendor";
import UpdateVendor from "./pages/UpdateVendor";


function App() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/admin"
          element={
            user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />
          }
        />
        <Route
          path="/admin/maintain-user"
          element={
            user?.role === "admin" ? <MaintainUser /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/maintain-vendor"
          element={
            user?.role === "admin" ? <MaintainVendor /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/add-user"
          element={user?.role === "admin" ? <AddUser /> : <Navigate to="/" />}
        />

        <Route
          path="/admin/update-user"
          element={
            user?.role === "admin" ? <UpdateUser /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/add-vendor"
          element={user?.role === "admin" ? <AddVendor /> : <Navigate to="/" />}
        />

        <Route
          path="/admin/update-vendor"
          element={
            user?.role === "admin" ? <UpdateVendor /> : <Navigate to="/" />
          }
        />

        <Route
          path="/vendor"
          element={
            user?.role === "vendor" ? <VendorDashboard /> : <Navigate to="/" />
          }
        />

        <Route
          path="/user"
          element={
            user?.role === "user" ? <UserDashboard /> : <Navigate to="/" />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
