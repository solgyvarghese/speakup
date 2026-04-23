import { useEffect, useState } from "react";
import api from "../api";
import Toast from "../components/Toast";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Lock, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";

export default function Home() {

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
      showToast("Failed to load confessions", "error");
    }
  };

  const supportConfession = async (id) => {
    try {
      await api.post(`confessions/${id}/support/`);
      showToast("Supported!");
      fetchConfessions();
    } catch {
      showToast("Support failed", "error");
    }
  };

  const reportConfession = async (id) => {
    try {
      const res = await api.post(`confessions/${id}/report/`);
      if (res.data.is_hidden) showToast("Hidden for safety!");
      else showToast("Reported!");
      fetchConfessions();
    } catch {
      showToast("Report failed", "error");
    }
  };

  useEffect(() => {
    fetchConfessions();
  }, []);

  /* ⏱ Time Ago Function */
  const timeAgo = (date) => {
    const now = new Date();
    const past = new Date(date);
    const seconds = Math.floor((now - past) / 1000);

    if (seconds < 60) return `${seconds}s ago`;

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      <Toast message={toast.message} type={toast.type} />

      {/* HERO */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-gray-200 rounded-3xl p-10 shadow-lg text-center"
      >

        <div className="flex justify-center mb-4">
          <div className="px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-sm text-blue-600 flex items-center gap-2">
            <Sparkles size={16}/>
            A safer space for awareness & support
          </div>
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          SpeakUp. <span className="text-blue-600">Stay Safe.</span> Stay Strong.
        </h2>

        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Anonymous confessions to raise awareness, support students safely and improve institutions responsibly.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">

          <Link
            to="/post"
            className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-bold shadow-md"
          >
            ✍️ Post a Confession
          </Link>

          <Link
            to="/help"
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-7 py-3 rounded-xl font-bold border border-gray-200"
          >
            🧠 Help & Resources
          </Link>

        </div>

      </motion.div>


      {/* FEATURES */}

      <div className="mt-8 grid md:grid-cols-3 gap-5">

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <Lock className="text-blue-600"/>
            <h3 className="text-lg font-bold text-gray-900">
              Anonymous Posting
            </h3>
          </div>

          <p className="text-gray-600 text-sm">
            Share experiences safely without login. Your identity stays private.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck className="text-green-600"/>
            <h3 className="text-lg font-bold text-gray-900">
              Safe Moderation
            </h3>
          </div>

          <p className="text-gray-600 text-sm">
            Report misuse. Posts auto-hide after multiple reports to keep the platform safe.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <HeartHandshake className="text-rose-600"/>
            <h3 className="text-lg font-bold text-gray-900">
              Support & Awareness
            </h3>
          </div>

          <p className="text-gray-600 text-sm">
            Support confessions to show solidarity and spread awareness responsibly.
          </p>
        </div>

      </div>


      {/* CONFESSION FEED */}

      <div className="mt-12">

        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Latest Confessions
        </h3>

        <div className="grid gap-5">

          {confessions.map((c, index) => (

            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
            >

              <div className="flex justify-between text-sm text-gray-500">

                <span className="font-semibold text-blue-600">
                  📌 {c.category}
                </span>

                <span>
                  🙂 {c.mood}
                </span>

              </div>

              {c.is_hidden ? (

                <p className="mt-3 text-red-600 font-semibold">
                  Hidden for safety (Reported multiple times)
                </p>

              ) : (

                <p className="mt-3 text-gray-800 text-lg">
                  {c.content}
                </p>

              )}

              <p className="text-sm text-blue-600 mt-2">
                🏫 {c.institution_name}
              </p>
              <p className="text-xs text-gray-500 mt-1">
Confession ID: {c.id}
</p>

              {c.image && (

                <img
                  src={`http://127.0.0.1:8000${c.image}`}
                  alt="upload"
                  className="mt-4 rounded-xl border border-gray-200"
                />

              )}


              <div className="flex gap-3 mt-5 items-center">

                <button
                  onClick={() => supportConfession(c.id)}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-semibold"
                >
                  ❤️ Support ({c.support_count})
                </button>

                <button
                  onClick={() => reportConfession(c.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-semibold"
                >
                  🚩 Report ({c.report_count})
                </button>

                <span className="ml-auto text-xs text-gray-500">
                  ⏱ {timeAgo(c.created_at)}
                </span>

              </div>

            </motion.div>

          ))}

        </div>

      </div>


      {/* FOOTER */}

      <footer className="mt-16 text-center text-gray-600 text-sm">

        <div className="bg-white border border-gray-200 rounded-2xl p-6">

          <p className="font-semibold text-gray-900">
            SpeakUp © 2026 — Silent Struggles
          </p>

          <p className="mt-2">
            Privacy • Safety Rules • Contact
          </p>

          <p className="mt-3 text-gray-500">
            If you feel unsafe right now, contact emergency helplines immediately.
          </p>

        </div>

      </footer>

    </div>
  );
}