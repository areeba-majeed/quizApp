import React from "react";
import { useNavigate } from "react-router-dom";

export default function SubjectCard({ title, description }) {
  const navigate = useNavigate();
  return (
    <div
      className="
        bg-white/90 backdrop-blur-md shadow-md rounded-2xl p-6 
        flex flex-col justify-between 
        transition-transform transform hover:scale-105 hover:shadow-xl hover:-translate-y-1 
        border border-purple-100
      "
    >
      <h2 className="text-2xl font-bold text-purple-800 mb-3">{title}</h2>
      <p className="text-gray-600 text-sm leading-relaxed flex-grow">
        {description}
      </p>
      <div className="mt-4">
        
      </div>
    </div>
  );
}
