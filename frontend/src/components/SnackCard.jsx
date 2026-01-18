import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const SnackCard = ({ snack, onOrder }) => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    if (quantity < 5) setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 flex flex-col h-full"
    >
      <div className="h-48 overflow-hidden relative group">
        <img
          src={
            snack.image ||
            "https://images.unsplash.com/photo-1599305011270-4cc85949ed4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
          } // Fallback image
          alt={snack.name}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-5 flex flex-col grow">
        <div className="flex justify-between items-start mb-2">
          <h3
            className="text-xl font-bold text-gray-800 line-clamp-1"
            title={snack.name}
          >
            {snack.name}
          </h3>
          <span className="bg-p-background text-p-secondary text-sm font-bold px-2 py-1 rounded-full">
            ₹{snack.price}
          </span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-600">Quantity:</span>
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={handleDecrement}
              disabled={quantity <= 1}
              className="p-1 rounded-md hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-gray-600"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="mx-3 font-semibold text-gray-800 w-4 text-center">
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              disabled={quantity >= 5}
              className="p-1 rounded-md hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-gray-600"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button
          onClick={() => onOrder(snack, quantity)}
          className="w-full mt-auto flex items-center justify-center gap-2 bg-p-accent text-white py-2.5 rounded-xl font-semibold hover:bg-opacity-90 transition-colors active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Order {quantity > 1 ? `(${quantity})` : "Now"}
        </button>
      </div>
    </motion.div>
  );
};

export default SnackCard;
