import {
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";

import AdminDashboard from "./pages/AdminDashboard";

import UserDashboard from "./pages/UserDashboard";

import OwnerDashboard from "./pages/OwnerDashboard";

import protectedRoute from "./routes/ProtectedRoute";
import Signup from "./pages/Signup";



export default function App() {

  return (
    
    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/admin"
        element={
          <protectedRoute
            role="ADMIN"
          >
            <AdminDashboard />
          </protectedRoute>
        }
      />

      <Route
        path="/user"
        element={
          <protectedRoute
            role="USER"
          >
            <UserDashboard />
          </protectedRoute>
        }
      />

      <Route
        path="/owner"
        element={
          <protectedRoute
            role="STORE_OWNER"
          >
            <OwnerDashboard />
          </protectedRoute>
        }
      />

    </Routes>
  );
}