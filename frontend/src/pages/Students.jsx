import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "../Store/studentsSlice";
import StudentCard from "../components/StudentCard";
import StudentModal from "../components/StudentModal";
import AddStudentModal from "../components/AddStudentModal";
import { Search, Plus } from "lucide-react";
import { motion } from "framer-motion";

const Students = () => {
  const dispatch = useDispatch();
  const {
    items: students,
    status,
    error,
  } = useSelector((state) => state.students);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchStudents());
    }
  }, [status, dispatch]);

  const filteredStudents = useMemo(() => {
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.studentId.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [students, searchTerm]);

  const visibleStudents = filteredStudents.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  const handleViewDetails = (student) => {
    setSelectedStudentId(student.studentId);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-[80vh] p-6 md:p-8">
      {/* Search Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-p-accent font-display">
              Student Directory
            </h1>
            <p className="text-gray-500 mt-1">
              Manage and view student profiles
            </p>
          </div>

          <div className="flex gap-4 items-center flex-1 justify-end w-full md:w-auto">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-p-secondary text-white px-4 py-3 rounded-xl font-bold shadow-md hover:bg-opacity-90 transition-all flex items-center gap-2 active:scale-95 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Add Student</span>
            </button>
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by Name or ID..."
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-p-secondary/50 focus:border-p-secondary sm:text-sm shadow-sm transition-all"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setVisibleCount(12);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto">
        {status === "loading" && (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-p-secondary"></div>
          </div>
        )}

        {status === "failed" && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-red-100">
            <p className="text-red-500 text-lg">
              Error loading students: {error?.message || "Unknown error"}
            </p>
          </div>
        )}

        {status === "succeeded" && filteredStudents.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <p className="text-gray-500 text-lg">
              No students found matching "{searchTerm}"
            </p>
          </div>
        )}

        {status === "succeeded" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleStudents.map((student, index) => (
                <motion.div
                  key={student._id || student.studentId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <StudentCard student={student} onClick={handleViewDetails} />
                </motion.div>
              ))}
            </div>

            {visibleCount < filteredStudents.length && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={handleLoadMore}
                  className="px-8 py-3 bg-white text-p-secondary border-2 border-p-secondary font-bold rounded-xl hover:bg-p-secondary hover:text-white transition-all shadow-md active:scale-95"
                >
                  Load More
                </button>
              </div>
            )}

            <p className="text-center text-gray-400 text-sm mt-6">
              Showing {Math.min(visibleCount, filteredStudents.length)} of{" "}
              {filteredStudents.length} students
            </p>
          </>
        )}
      </div>

      <StudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        studentId={selectedStudentId}
      />

      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};

export default Students;
