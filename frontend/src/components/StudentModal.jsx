import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Clock, ShoppingBag, Utensils } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudentById } from "../Store/studentsSlice";
import { useNavigate } from "react-router-dom";

const StudentModal = ({ isOpen, onClose, studentId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentStudent, status, error } = useSelector(
    (state) => state.students,
  );

  useEffect(() => {
    if (isOpen && studentId) {
      dispatch(fetchStudentById(studentId));
    }
  }, [isOpen, studentId, dispatch]);

  const handleOrderNow = () => {
    if (currentStudent) {
      navigate("/snacks", {
        state: { studentId: currentStudent.student.studentId },
      });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-4 bg-p-background border-b border-gray-100 flex justify-between items-center shrink-0">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <User className="w-5 h-5 text-p-secondary" />
              Student Details
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition-colors p-1 rounded-full hover:bg-black/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto">
            {status === "loading" && (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-p-secondary"></div>
              </div>
            )}

            {status === "failed" && (
              <div className="text-center py-6 text-red-500">
                Failed to load student details: {error?.message}
              </div>
            )}

            {status === "succeeded" && currentStudent && (
              <div className="space-y-8">
                {/* Basic Info */}
                <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                  <div className="flex gap-6 items-start">
                    <div className="w-24 h-24 bg-p-background rounded-full flex items-center justify-center text-p-secondary font-bold text-4xl shrink-0">
                      {currentStudent.student.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h1 className="text-3xl font-bold text-gray-800">
                        {currentStudent.student.name}
                      </h1>
                      <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-600">
                        <span className="px-3 py-1 bg-gray-100 rounded-full font-medium">
                          ID: {currentStudent.student.studentId}
                        </span>
                        <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full font-medium border border-green-100">
                          Ref: {currentStudent.student.referralCode}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleOrderNow}
                    className="flex items-center gap-2 px-6 py-2 bg-p-accent text-white font-bold rounded-xl shadow-md hover:bg-opacity-90 transition-all active:scale-95 whitespace-nowrap"
                  >
                    <Utensils className="w-4 h-4" />
                    Order Now
                  </button>
                </div>

                {/* Order History */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-p-accent" />
                    Recent Orders
                  </h3>

                  {currentStudent.orders && currentStudent.orders.length > 0 ? (
                    <div className="space-y-3">
                      {currentStudent.orders.map((order, index) => (
                        <div
                          key={index}
                          className="bg-gray-50 rounded-xl p-4 flex justify-between items-center border border-gray-100"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                              <span className="font-bold text-gray-400">
                                #{index + 1}
                              </span>
                            </div>
                            <div>
                              <p className="font-bold text-gray-800">
                                {order.snackName}
                              </p>
                              <p className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Qty: {order.quantity}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-p-secondary">
                              ₹{order.payableAmount}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic text-center py-4 bg-gray-50 rounded-xl">
                      No orders found.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default StudentModal;
