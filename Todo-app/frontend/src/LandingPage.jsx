import React from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  const goToApp = () => {
    navigate("/todos");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 flex flex-col items-center justify-center px-5">
      
      {/* Main Card */}
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-3xl text-center transform transition-transform hover:scale-105">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4 animate-bounce">
          TodoMaster ✅
        </h1>
        <p className="text-gray-600 mb-6 text-lg md:text-xl">
          Organize your tasks efficiently and boost your productivity.  
          Manage, update, and track all your todos in one place.
        </p>
        <button
          onClick={goToApp}
          className="bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
        >
          Get Started
        </button>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
          <div className="bg-blue-50 p-5 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-2">
            <h2 className="text-xl font-bold mb-2 text-blue-600">Add Tasks</h2>
            <p className="text-gray-600">Quickly add your tasks and never forget anything important.</p>
          </div>
          <div className="bg-purple-50 p-5 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-2">
            <h2 className="text-xl font-bold mb-2 text-purple-600">Update Tasks</h2>
            <p className="text-gray-600">Modify tasks easily as your priorities change throughout the day.</p>
          </div>
          <div className="bg-pink-50 p-5 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-2">
            <h2 className="text-xl font-bold mb-2 text-pink-600">Delete Tasks</h2>
            <p className="text-gray-600">Remove completed or unnecessary tasks to stay organized.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="text-white mt-10 text-sm md:text-base">
        Developed with ❤️ using React, Tailwind CSS & Flask
      </p>
    </div>
  );
}

export default LandingPage;
