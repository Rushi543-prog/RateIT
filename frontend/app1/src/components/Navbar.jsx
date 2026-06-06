import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } =
    useAuth();

  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">

        <Link
          className="navbar-brand"
          to="/"
        >
          RateIt
        </Link>

        {user && (
          <>
            <span className="text-white">
              {user.name}
            </span>

            <button
              className="btn btn-danger ms-3"
              onClick={logout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}