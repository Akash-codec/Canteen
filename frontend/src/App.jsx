import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Snacks from "./pages/Snacks";
import Students from "./pages/Students";
import Landingpage from "./pages/Landingpage";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-p-background font-sans text-gray-900">
        <Navbar />
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 pt-24">
          <Routes>
            <Route path="/" element={<Landingpage />} />
            <Route path="/snacks" element={<Snacks />} />
            <Route path="/students" element={<Students />} />
          </Routes>
        </main>
        <Toaster
          position="top-right"
          toastOptions={{
            className: "",
            style: {
              fontSize: "14px",
            },
          }}
        />
      </div>
    </Router>
  );
};

export default App;
