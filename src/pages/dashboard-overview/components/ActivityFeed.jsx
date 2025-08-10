// src/dashboard-overview/components/ActivityFeed.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaArrowUp, FaArrowDown, FaExchangeAlt } from "react-icons/fa";

export default function ActivityFeed() {
  const activities = [
    {
      id: 1,
      type: "Alım",
      amount: "₺5.000",
      date: "10 Ağustos 2025",
      icon: <FaArrowUp className="text-green-400" />,
      color: "bg-green-500/10",
    },
    {
      id: 2,
      type: "Satım",
      amount: "₺2.500",
      date: "9 Ağustos 2025",
      icon: <FaArrowDown className="text-red-400" />,
      color: "bg-red-500/10",
    },
    {
      id: 3,
      type: "Takas",
      amount: "₺1.200",
      date: "8 Ağustos 2025",
      icon: <FaExchangeAlt className="text-blue-400" />,
      color: "bg-blue-500/10",
    },
  ];

  return (
    <div className="bg-card p-6 rounded-2xl border border-border shadow-lg">
      <h2 className="text-xl font-bold mb-4">Son İşlemler</h2>
      <ul className="space-y-4">
        {activities.map((activity, index) => (
          <motion.li
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-3 rounded-full ${activity.color} flex items-center justify-center`}
              >
                {activity.icon}
              </div>
              <div>
                <p className="font-medium text-foreground">{activity.type}</p>
                <p className="text-xs text-muted-foreground">{activity.date}</p>
              </div>
            </div>
            <span className="font-bold text-foreground">{activity.amount}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
