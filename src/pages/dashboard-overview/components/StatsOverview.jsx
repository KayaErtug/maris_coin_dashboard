// src/dashboard-overview/components/StatsOverview.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

export default function StatsOverview() {
  const stats = [
    {
      id: 1,
      title: "Günlük İşlem",
      value: "₺45,200",
      change: "+5.4%",
    },
    {
      id: 2,
      title: "Yeni Kullanıcı",
      value: "28",
      change: "+12%",
    },
    {
      id: 3,
      title: "Token Satışı",
      value: "₺9,800",
      change: "-2.1%",
    },
    {
      id: 4,
      title: "Aktif Görevler",
      value: "14",
      change: "+7%",
    },
  ];

  return (
    <motion.section
      className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 shadow-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-xl font-bold text-white mb-4">İstatistik Özeti</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {stats.map((stat, index) => {
          const isPositive = stat.change.startsWith("+");
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between bg-black/30 p-4 rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div>
                <p className="text-sm text-gray-400">{stat.title}</p>
                <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
              </div>
              <div
                className={`flex items-center text-sm font-medium ${
                  isPositive ? "text-green-400" : "text-red-400"
                }`}
              >
                {isPositive ? <FaArrowUp /> : <FaArrowDown />}
                <span className="ml-1">{stat.change}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
