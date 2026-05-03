import React, { useId, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login({
  LoginName,
  LoginNameSetter,
  Password,
  Passwordsetter,
  Loginsetter,
  LoginStorageStatus
}) {
  const id = useId();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  function handleLogin(e) {
  e.preventDefault();

  if (!LoginName || !Password) {
    setError("Please enter both name and password.");
    return;
  }

  let savedUsers = JSON.parse(localStorage.getItem('Users')) || [];
  let user = savedUsers.find(u => u.name === LoginName);

  if (!user) {
    setError("No account found with that name.");
    return;
  }
  if (user.password !== Password) {
    setError("Incorrect password.");
    return;
  }

Loginsetter();
localStorage.setItem("currentUser", JSON.stringify(user));  // ✅ save logged-in user

  setError("");
  navigate("/home", { state: { Name: LoginName } });
    Passwordsetter({ target: { value: "" } });
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-purple-200">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-purple-700 mb-6">
          Welcome Back
        </h2>

        {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

        <label htmlFor={`${id}-name`} className="block text-gray-700 mb-1">
          Enter your name:
        </label>
        <input
          type="text"
          id={`${id}-name`}
          value={LoginName}       
          onChange={LoginNameSetter}
          placeholder="Write name here..."
          className="w-full px-3 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />

        <label htmlFor={`${id}-password`} className="block text-gray-700 mb-1">
          Type password:
        </label>
        <input
          type="password"
          id={`${id}-password`}
          value={Password}
          onChange={Passwordsetter}
          placeholder="Write password here..."
          className="w-full px-3 py-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />

        <button
          onClick={handleLogin}
          disabled={LoginStorageStatus}
          className="block w-full text-center bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
        >
          Login
        </button>

        <p className="mt-4 text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-purple-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
