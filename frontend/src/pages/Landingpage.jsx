import React from "react";
import { Link } from "react-router-dom";
import { Pizza, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Landingpage = () => {
  return (
    <div className="min-h-[80vh] flex justify-center p-4">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Section */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-extrabold text-p-accent mb-6 font-display tracking-tight"
          >
            Welcome to <span className="text-p-secondary">EDZY Canteen</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-4 text-xl text-gray-700 max-w-2xl mx-auto mb-10"
          >
            Streamline your school canteen operations. Manage snacks inventory
            and student orders efficiently in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/snacks"
              className="group flex items-center gap-2 px-6 py-4 bg-p-accent text-white rounded-xl font-semibold shadow-lg hover:bg-opacity-90 transition-all duration-300 transform hover:-translate-y-1"
            >
              <Pizza className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Snacks
              <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
            </Link>

            <Link
              to="/students"
              className="group flex items-center gap-2 px-6 py-4 bg-p-secondary text-white rounded-xl font-semibold shadow-lg hover:bg-opacity-90 transition-all duration-300 transform hover:-translate-y-1"
            >
              <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Students
              <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
            </Link>
          </motion.div>
        </div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src="/hero-bg.jpg"
            alt="Canteen Illustration"
            className="w-full max-w-xl rounded-3xl shadow-xl"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Landingpage;
