import { useEffect, useMemo, useState } from "react";
import api from "../api";
import Toast from "../components/Toast";
import { motion } from "framer-motion";

const CATEGORY_LIST = [
  "Ragging",
  "Harassment",
  "Mental Health",
  "Academic Pressure",
  "Toxic Workplace",
  "Relationship",
  "Family",
  "Other",
];

export default function Filter() {
  const [selectedCategory, setSelectedCategory] = useState("Ragging");
  const [confessions, setConfessions] = useState([]);
  const [toast, setToast] = useState({ message: "", type: "" });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 2000);
  };

  const fetchConfessions = async () => {
    try {
      const res = await api.get("confessions/public/");
      setConfessions(res.data);
    } catch {
      showToast("❌ Failed to load confessions", "error");
    }
  };

  useEffect(() => {
    fetchConfessions();
  }, []);

  const filteredConfessions = useMemo(() => {
    return confessions.filter((c) => c.category === selectedCategory);
  }, [confessions, selectedCategory]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-6">

      <Toast message={toast.message} type={toast.type} />

      {/* FILTER BOX */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 shadow-lg"
      >
        <h2 className="text-3xl font-bold text-white mb-2">
          Filter by Category
        </h2>

        <p className="text-gray-400 mb-6">
          Select a category to view public confessions.
        </p>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full md:w-96 border border-slate-700 bg-slate-900 text-white p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {CATEGORY_LIST.map((cat) => (
            <option key={cat} value={cat} className="bg-gray-900">
              {cat}
            </option>
          ))}
        </select>
      </motion.div>

      {/* CONFESSION RESULTS */}
      <div className="mt-8 grid gap-6">

        {filteredConfessions.length === 0 ? (

          <p className="text-gray-400 text-center py-10">
            No confessions found in <b>{selectedCategory}</b>.
          </p>

        ) : (

          filteredConfessions.map((c, index) => (

            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="bg-slate-900/60 backdrop-blur-lg border border-slate-700 rounded-2xl shadow-lg p-6 hover:border-indigo-500 transition"
            >

              {/* HEADER */}
              <div className="flex justify-between items-center text-sm text-gray-400">

                <span className="font-semibold text-indigo-400">
                  📌 {c.category}
                </span>

                <span>🙂 {c.mood}</span>

              </div>

              {/* CONTENT */}

              {c.is_hidden ? (

                <p className="mt-3 text-red-400 font-bold">
                  🚫 Hidden for safety (Reported 3+ times)
                </p>

              ) : (

                <p className="mt-3 text-gray-200 leading-relaxed text-base">
                  {c.content}
                </p>

              )}

              {/* IMAGE */}

              {c.image && (

                <img
                  src={`http://127.0.0.1:8000${c.image}`}
                  alt="upload"
                  className="mt-4 rounded-xl max-h-80 w-full object-cover border border-slate-700"
                />

              )}

              {/* AUDIO */}

              {c.audio && (

                <audio controls className="mt-4 w-full">
                  <source src={`http://127.0.0.1:8000${c.audio}`} />
                </audio>

              )}

              {/* ACTION BUTTONS */}

              {!c.is_hidden && (

                <div className="flex gap-3 mt-4">

                  <button className="px-4 py-1 text-sm rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white transition">
                    👍 Support
                  </button>

                  <button className="px-4 py-1 text-sm rounded-lg bg-red-500 hover:bg-red-600 text-white transition">
                    🚩 Report
                  </button>

                </div>

              )}

              {/* ID */}

              <div className="mt-4 text-xs text-gray-500">
                ID: {c.id}
              </div>

            </motion.div>

          ))

        )}

      </div>

    </div>
  );
}