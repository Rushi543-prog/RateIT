import { useState } from "react";

export default function Signup() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <h2>Sign Up</h2>

        <input
          className="form-control mb-2"
          placeholder="Name"
        />

        <input
          className="form-control mb-2"
          placeholder="Email"
        />

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
        />

        <button className="btn btn-success">
          Register
        </button>
      </div>
    </div>
  );
}