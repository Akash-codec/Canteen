import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Info } from "lucide-react";

const OrderModal = ({
  isOpen,
  onClose,
  onConfirm,
  snack,
  quantity,
  initialStudentId,
}) => {
  const [studentId, setStudentId] = useState(initialStudentId || "");
  const [referralCode, setReferralCode] = useState("");
  const [error, setError] = useState("");

  React.useEffect(() => {
    if (isOpen && initialStudentId) {
      setStudentId(initialStudentId);
    }
  }, [isOpen, initialStudentId]);

  if (!isOpen || !snack) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentId.trim()) {
      setError("Student ID is required");
      return;
    }
    onConfirm(
      studentId,
      referralCode,
      totalAmount - (referralCode ? totalAmount * 0.05 : 0),
    );
    setStudentId("");
    setReferralCode("");
    setError("");
  };

  const totalAmount = snack.price * quantity;
  const discount = referralCode ? totalAmount * 0.05 : 0;
  const finalAmount = totalAmount - discount;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-4 bg-p-background border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Confirm Order</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition-colors p-1 rounded-full hover:bg-black/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            <div className="bg-gray-50 rounded-xl p-4 mb-6 flex gap-4 items-center">
              <img
                src={snack.image}
                alt={snack.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-bold text-gray-800">{snack.name}</h3>
                <p className="text-sm text-gray-500">
                  {quantity} x ₹{snack.price}
                </p>
                <div className="mt-2 text-sm space-y-1">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal:</span>
                    <span>₹{totalAmount}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount (5%):</span>
                      <span>-₹{discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-p-secondary text-base pt-1 border-t border-gray-200">
                    <span>Total:</span>
                    <span>₹{finalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value);
                    setError("");
                  }}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    error
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-200 focus:ring-p-secondary/30"
                  } focus:outline-none focus:ring-4 transition-all bg-gray-50 focus:bg-white`}
                  placeholder="Enter your student ID"
                  autoFocus
                />
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  Referral Code
                  <div className="group relative">
                    <Info className="w-4 h-4 text-gray-400 cursor-help" />
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                      Use a referral code to avail a 5% discount on your order!
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
                    </div>
                  </div>
                </label>
                <input
                  type="text"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-p-secondary/30 focus:outline-none focus:ring-4 transition-all bg-gray-50 focus:bg-white"
                  placeholder="Enter referral code (optional)"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-3 text-gray-700 font-semibold bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 text-white font-semibold bg-p-accent hover:bg-opacity-90 rounded-xl shadow-lg transition-transform active:scale-95 flex justify-center items-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Confirm Order
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default OrderModal;
