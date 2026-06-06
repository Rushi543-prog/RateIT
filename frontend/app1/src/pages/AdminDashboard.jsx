import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Admin Dashboard</h2>

        <div className="alert alert-info">
          Manage Stores, Users
          and Ratings
        </div>
      </div>
    </>
  );
}