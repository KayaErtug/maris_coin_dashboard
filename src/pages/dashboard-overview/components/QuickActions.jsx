// src/dashboard-overview/components/QuickActions.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaPlus, FaExchangeAlt, FaWallet, FaBell } from "react-icons/fa";

export default function QuickActions() {
  const actions = [
    {
      id: 1,
      title: "Token Ekle",
      icon: <FaPlus className="text-green-400 text-xl" />,
      bg: "bg-green-500/10",
    },
    {
      id: 2,
      title: "Token Takas",
      icon: <FaExchangeAlt className="text-blue-400 text-xl" />,
      bg: "bg-blue-500/10",
    },
    {
      id: 3,
      title: "Cüzdanı Görüntüle",
      icon: <FaWallet className="text-yellow-400 text-xl" />,
      bg: "bg-yellow-500/10",
    },
    {
      id: 4,
      title: "Bildirimler",
      icon: <FaBell className="text-purple-400 text-xl" />,
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="bg-card p-6 rounded-2xl border border-border shadow-lg">
      <h2 className="text-xl font-bold mb-4">Hızlı İşlemler</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <motion.button
            key={action.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className={`flex flex-col items-center justify-center p-4 rounded-xl ${action.bg} hover:scale-105 transition-transform`}
          >
            {action.icon}
            <span className="mt-2 text-sm font-medium text-foreground text-center">
              {action.title}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
