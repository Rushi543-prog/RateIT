import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const user =
                await login(
                    email,
                    password
                );

            if (user.role === "ADMIN") {
                navigate("/admin");
            }

            else if (
                user.role === "STORE_OWNER"
            ) {
                navigate("/owner");
            }

            else {
                navigate("/user");
            }

        } catch (error) {

            alert("Invalid Credentials");

        }
    };

    return (
        <div className="container">

            <div
                className="row justify-content-center align-items-center"
                style={{ height: "100vh" }}
            >

                <div className="col-md-4">

                    <div className="card p-4 shadow">

                        <h2 className="text-center mb-4">
                            RateIt Login
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                                <p className="text-center mt-3">
                                    Don't have an account?
                                    <Link to="/signup"> Sign Up</Link> </p>
                            </div>

                            <button
                                className="btn btn-primary w-100"
                            >
                                Login
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}