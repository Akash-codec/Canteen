import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSnacks } from "../Store/snacksSlice";
import { addOrder } from "../Store/ordersSlice";
import SnackCard from "../components/SnackCard";
import OrderModal from "../components/OrderModal";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const Snacks = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { items: snacks, status, error } = useSelector((state) => state.snacks);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSnack, setSelectedSnack] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState(1);

  // Check for studentId from navigation state (Add Student -> Order Now)
  const [initialStudentId, setInitialStudentId] = useState("");
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (location.state?.studentId) {
      setInitialStudentId(location.state.studentId);
    }
  }, [location.state]);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchSnacks());
    }
  }, [status, dispatch]);

  const handleOrder = (snack, quantity) => {
    setSelectedSnack(snack);
    setOrderQuantity(quantity);
    setIsModalOpen(true);
  };

  const handleConfirmOrder = async (studentId, referralCode, finalAmount) => {
    try {
      const orderData = {
        studentId,
        referralCode,
        items: [
          {
            snack: selectedSnack._id,
            quantity: orderQuantity,
            price: selectedSnack.price * orderQuantity, // Keep line item subtotal for now
          },
        ],
        totalAmount: finalAmount, // Use the discounted total
      };

      await dispatch(addOrder(orderData)).unwrap();
      setIsModalOpen(false);
      setResetKey((prev) => prev + 1); // Reset snack cards (quantity)
      // Toast is already handled in the slice
    } catch (err) {
      console.error("Order failed", err);
    }
  };

  const filteredSnacks = snacks.filter((snack) =>
    snack.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-[80vh] p-6 md:p-8">
      {/* Search Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-p-accent font-display">
              Snacks Menu
            </h1>
            <p className="text-gray-500 mt-1">
              Delicious choices for your break
            </p>
          </div>

          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search snacks..."
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-p-secondary/50 focus:border-p-secondary sm:text-sm shadow-sm transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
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
              Error loading snacks: {error?.message || "Unknown error"}
            </p>
            <button
              onClick={() => dispatch(fetchSnacks())}
              className="mt-4 px-4 py-2 bg-p-secondary text-white rounded-lg hover:bg-opacity-90"
            >
              Retry
            </button>
          </div>
        )}

        {status === "succeeded" && filteredSnacks.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <p className="text-gray-500 text-lg">
              No snacks found matching "{searchTerm}"
            </p>
          </div>
        )}

        {status === "succeeded" && filteredSnacks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSnacks.map((snack, index) => (
              <motion.div
                key={`${snack._id || index}-${resetKey}`} // Use unique ID with resetKey
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <SnackCard snack={snack} onOrder={handleOrder} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <OrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmOrder}
        snack={selectedSnack}
        quantity={orderQuantity}
        initialStudentId={initialStudentId}
      />
    </div>
  );
};

export default Snacks;
