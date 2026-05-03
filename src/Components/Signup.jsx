import React, { useId, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup({
  Name,
  Namesetter,
  Password,
  Passwordsetter,
  confirmPassword,
  setConfirmation,
  Signupsetter,
  Storagestatus,

}) {
  const id = useId();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  function handleSignup(e) {
  e.preventDefault();

  if (!Name || !Password || !confirmPassword) {
    setError("Please fill all fields.");
    return;
  }
  if (Password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  let savedUsers = JSON.parse(localStorage.getItem('Users')) || [];
  if (savedUsers.some(user => user.name === Name)) {
    setError("This username has already been used.");
    return;
  }

savedUsers.push({ name: Name, password: Password });
localStorage.setItem("Users", JSON.stringify(savedUsers));
localStorage.setItem("currentUser", JSON.stringify({ name: Name, password: Password })); 
Signupsetter(); 
  setError("");
  navigate("/home", { state: { Name } });
  Passwordsetter({ target: { value: "" } });
  setConfirmation({ target: { value: "" } });
}

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-purple-200">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-center text-purple-800 mb-8">
          Create Your Account
        </h2>

        {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

        <label htmlFor={`${id}-name`} className="block text-gray-700 mb-2 font-medium">
          Your Name
        </label>
        <input
          type="text"
          id={`${id}-name`}
          value={Name}
          onChange={Namesetter}
          placeholder="Write name here..."
          className="w-full px-4 py-3 mb-6 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />

        <label htmlFor={`${id}-password`} className="block text-gray-700 mb-2 font-medium">
          Password
        </label>
        <input
          type="password"
          id={`${id}-password`}
          value={Password}
          onChange={Passwordsetter}
          placeholder="Write password here..."
          className="w-full px-4 py-3 mb-6 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />

        <label htmlFor={`${id}-confirm-password`} className="block text-gray-700 mb-2 font-medium">
          Confirm Password
        </label>
        <input
          type="password"
          id={`${id}-confirm-password`}
          value={confirmPassword}
          onChange={setConfirmation}
          placeholder="Confirm password..."
          className="w-full px-4 py-3 mb-8 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />

        <button
          onClick={handleSignup}
          disabled={Storagestatus}
          className="block w-full text-center bg-purple-700 text-white py-3 rounded-xl text-lg font-semibold hover:bg-purple-800 transition-colors shadow-md"
        >
          Create Account
        </button>

        <p className="mt-6 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-700 font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
