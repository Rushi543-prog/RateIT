import Navbar from "../components/Navbar";

export default function UserDashboard() {

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>User Dashboard</h2>

        <p>
          Browse Stores and
          Submit Ratings
        </p>
      </div>
    </>
  );
}