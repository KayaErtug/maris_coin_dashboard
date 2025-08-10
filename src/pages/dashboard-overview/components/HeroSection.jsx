// src/dashboard-overview/components/HeroSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaRocket } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white py-20 px-6 rounded-2xl shadow-xl overflow-hidden">
      {/* Arka plan efektleri */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
      </div>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* İkon */}
        <FaRocket className="text-purple-400 text-6xl mx-auto mb-4 animate-bounce" />

        {/* Başlık */}
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Maris Coin Dashboard
        </h1>

        {/* Açıklama */}
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
          Tüm veriler, istatistikler ve hedefler tek bir yerde. Anlık takip, modern tasarım.
        </p>

        {/* Buton */}
        <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-3 rounded-full text-lg font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-purple-500/40">
          🚀 Hemen Keşfet
        </button>

        {/* İstatistikler */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { value: "₺150K", label: "Toplam Hacim" },
            { value: "+24%", label: "Aylık Artış" },
            { value: "320", label: "Aktif Kullanıcı" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
