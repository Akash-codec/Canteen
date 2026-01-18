import React from "react";
import { motion } from "framer-motion";
import { User, Copy, GraduationCap } from "lucide-react";
import toast from "react-hot-toast";

const StudentCard = ({ student, onClick }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 flex flex-col h-full relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <GraduationCap className="w-24 h-24 text-p-secondary" />
      </div>

      <div className="flex items-center gap-4 mb-4 z-10">
        <div className="w-12 h-12 bg-p-background rounded-full flex items-center justify-center text-p-secondary font-bold text-xl">
          {student.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3
            className="text-lg font-bold text-gray-800 line-clamp-1"
            title={student.name}
          >
            {student.name}
          </h3>
          <p className="text-gray-500 text-sm">ID: {student.studentId}</p>
        </div>
      </div>

      <div className="mt-auto space-y-3 z-10">
        <div
          className="bg-gray-50 rounded-lg p-3 flex justify-between items-center group/code cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => copyToClipboard(student.referralCode)}
        >
          <div>
            <span className="text-xs text-gray-500 block uppercase tracking-wider">
              Referral Code
            </span>
            <span className="font-mono font-bold text-p-secondary">
              {student.referralCode}
            </span>
          </div>
          <Copy className="w-4 h-4 text-gray-400 group-hover/code:text-p-secondary transition-colors" />
        </div>

        <button
          onClick={() => onClick(student)}
          className="block w-full text-center py-2.5 bg-p-accent text-white rounded-xl font-semibold hover:bg-opacity-90 transition-colors shadow-md"
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
};

export default StudentCard;
