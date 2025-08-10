// src/dashboard-overview/components/MetricsGrid.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaChartLine, FaUsers, FaWallet, FaExchangeAlt } from "react-icons/fa";

const metrikler = [
  {
    id: 1,
    başlık: "Toplam Hacim",
    değer: "₺150K",
    ikon: <FaWallet className="text-purple-400 text-3xl" />,
    açıklama: "Tüm zamanların işlem hacmi",
  },
  {
    id: 2,
    başlık: "Aylık Artış",
    değer: "+24%",
    ikon: <FaChartLine className="text-green-400 text-3xl" />,
    açıklama: "Son 30 gündeki büyüme oranı",
  },
  {
    id: 3,
    başlık: "Aktif Kullanıcı",
    değer: "320",
    ikon: <FaUsers className="text-blue-400 text-3xl" />,
    açıklama: "Platformu kullanan aktif kişiler",
  },
  {
    id: 4,
    başlık: "İşlem Sayısı",
    değer: "1.245",
    ikon: <FaExchangeAlt className="text-yellow-400 text-3xl" />,
    açıklama: "Toplam gerçekleştirilen işlemler",
  },
];

export default function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrikler.map((metrik, index) => (
        <motion.div
          key={metrik.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-card p-6 rounded-2xl border border-border shadow-lg hover:shadow-purple-500/10 transition-shadow duration-300"
        >
          <div className="flex items-center space-x-4 mb-4">
            {metrik.ikon}
            <div>
              <p className="text-sm text-muted-foreground">{metrik.başlık}</p>
              <p className="text-2xl font-bold text-foreground">{metrik.değer}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{metrik.açıklama}</p>
        </motion.div>
      ))}
    </div>
  );
}
