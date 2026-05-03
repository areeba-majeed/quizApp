import React from "react";
import SubjectCard from "./Cards";
import { useNavigate } from "react-router-dom";
import { useEffect } from 'react';
export default function Homepage({ isLogin, isSignup }) {
  const navigate = useNavigate();
  useEffect(() => {
    if (!isLogin) navigate('/login');
  }, [isLogin, navigate]);

  // rest of component...


  function buttonNavigation() {
    if (isLogin || isSignup) {
      navigate("/setup");
    } else {
      navigate("/login");
    }
  }

  return (
    <div className="px-8 py-10 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 min-h-screen">
      <h1 className="text-4xl font-extrabold text-purple-800 mb-4">
        Welcome to BrainBolt!
      </h1>
      <p className="text-gray-700 text-lg mb-2">
        Test your web development skills — quick, fun, and free.
      </p>
      <p className="text-gray-600 mb-10 max-w-3xl text-center mx-auto">
        Choose a topic, pick your difficulty, and see how much you know. 
        Whether you’re learning HTML basics or exploring React concepts,
        we’ve got you covered.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <SubjectCard 
          title="HTML" 
          description="Master the building blocks of the web — tags, attributes, and structure." 
        />
        <SubjectCard 
          title="SQL" 
          description="Show off your database skills with queries, joins, and aggregations." 
        />
        <SubjectCard 
          title="Node.JS" 
          description="Challenge yourself on backend concepts, async code, and APIs." 
        />
        <SubjectCard 
          title="React.JS" 
          description="Level up with components, hooks, and efficient state management." 
        />
      </div>

      <button
        onClick={buttonNavigation}
        className="px-6 py-2 mx-auto mt-10 bg-purple-600 text-white rounded-lg text-base font-semibold shadow-md 
                   hover:bg-purple-700 hover:scale-105 hover:shadow-lg 
                   transition-all duration-300 ease-in-out transform"
      >
        Test Yourself
      </button>
    </div>
  );
}
