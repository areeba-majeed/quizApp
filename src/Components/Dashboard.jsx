import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Scorecard({ Name, score: propScore, total: propTotal }) {
  const location = useLocation();
  const navigate = useNavigate();

  // read values from location.state, but fall back to props if not present
  const {
    score = propScore || 0,
    name = Name || "Guest",
    total = propTotal || 0,
  } = location.state || {};

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-md text-center">
        <h1 className="text-4xl font-extrabold text-green-800 mb-6">Scorecard</h1>

        <p className="text-xl text-gray-700 mb-2">
          <span className="font-semibold">Name:</span> {name}
        </p>
        <p className="text-xl text-gray-700 mb-4">
          <span className="font-semibold">Score:</span> {score} / {total}
        </p>

        <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
          <div
            className="bg-green-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <p className="text-lg font-medium text-gray-600 mb-8">
          You scored <span className="text-green-700 font-bold">{percentage}%</span>
        </p>

        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-green-700 text-white rounded-xl shadow-md text-lg font-semibold hover:bg-green-800 transition-colors"
        >
          Go Home
        </button>
      </div>
    </div>
  );
}
