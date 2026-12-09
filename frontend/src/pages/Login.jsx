import React, { useState } from "react";
import { loginStudent } from "../services/StudentApi";
import { connectSocket } from "../services/socket";

function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const response = await loginStudent(formData);

            setMessage(response.message || "Login successful");

            // Connect Socket.IO after successful login
            connectSocket();

            // Clear password
            setFormData({
                email: "",
                password: ""
            });

        } catch (error) {
            console.error("Login error:", error);

            setMessage(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-96"
            >

                <h2 className="text-2xl font-bold text-center mb-6">
                    Student Login
                </h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 disabled:bg-gray-400"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                {message && (
                    <p className="text-center mt-4 text-sm">
                        {message}
                    </p>
                )}

            </form>

        </div>
    );
}

export default Login;