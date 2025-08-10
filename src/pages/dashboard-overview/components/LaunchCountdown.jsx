// src/dashboard-overview/components/LaunchCountdown.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaClock } from "react-icons/fa";

export default function LaunchCountdown() {
  const hedefTarih = new Date("2025-12-31T23:59:59").getTime();
  const [kalanSure, setKalanSure] = useState({ gün: 0, saat: 0, dakika: 0, saniye: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const simdi = new Date().getTime();
      const fark = hedefTarih - simdi;

      const gün = Math.floor(fark / (1000 * 60 * 60 * 24));
      const saat = Math.floor((fark % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const dakika = Math.floor((fark % (1000 * 60 * 60)) / (1000 * 60));
      const saniye = Math.floor((fark % (1000 * 60)) / 1000);

      setKalanSure({ gün, saat, dakika, saniye });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="bg-card p-6 rounded-2xl border border-border shadow-lg text-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <FaClock className="text-purple-400 text-4xl mx-auto mb-4 animate-pulse" />
      <h2 className="text-xl font-bold mb-2">Büyük Lansmana Geri Sayım</h2>
      <p className="text-muted-foreground mb-6">
        Yeni özellikler ve sürprizlerle çok yakında!
      </p>

      <div className="grid grid-cols-4 gap-3">
        {Object.entries(kalanSure).map(([label, value], index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-muted p-4 rounded-xl"
          >
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <p className="text-xs uppercase text-muted-foreground">{label}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
