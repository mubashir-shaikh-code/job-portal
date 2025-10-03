import React from "react";
import { Link } from "react-router-dom";
import jobImage from "../assets/1.jpg";

const Home = () => {
  return (
    <section className="min-h-screen w-full bg-gradient-to-r from-blue-900 to-blue-200 text-white flex items-center justify-center">
      <div className="w-full px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Image */}
        <div className="flex justify-center">
          <img
            src={jobImage}
            alt="Job search illustration"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </div>

        {/* Right Side - Intro Text */}
        <div className="flex flex-col justify-center space-y-6 px-4">
          <h1 className="text-4xl font-bold leading-tight">
            Find Your Dream Job with <span className="text-yellow-400">JobPortal</span>
          </h1>
          <p className="text-lg text-gray-200">
            Explore thousands of opportunities from top companies. Whether you're a fresh graduate or a seasoned professional, JobPortal helps you take the next step in your career.
          </p>
          <div>
            <Link
              to="/jobs"
              className="inline-block bg-blue-400 text-indigo-900 font-semibold px-6 py-3 rounded-lg hover:bg-blue-300 transition"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
