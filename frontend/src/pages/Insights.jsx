import { useEffect, useState } from "react";
import api from "../api";
import { motion } from "framer-motion";

export default function Insights() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("confessions/public/")
      .then(res => {
        const counts = {};
        res.data.forEach(c => {
          counts[c.category] = (counts[c.category] || 0) + 1;
        });
        setStats(counts);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4">
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6 text-gray-800"
      >
        Awareness Insights
      </motion.h1>

      <p className="text-gray-600 mb-8">
        These insights are generated from public confessions to understand
        common issues faced across institutions.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Object.keys(stats).length === 0 && (
          <p className="text-gray-500">No data available yet.</p>
        )}

        {Object.entries(stats).map(([category, count]) => (
          <motion.div
            key={category}
            whileHover={{ scale: 1.03 }}
            className="bg-white border rounded-2xl shadow-md p-6 text-center"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {category}
            </h3>

            <p className="text-4xl font-bold text-indigo-600">
              {count}
            </p>

            <p className="text-gray-500 mt-1">confessions</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}