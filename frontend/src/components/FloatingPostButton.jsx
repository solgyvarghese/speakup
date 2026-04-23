import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function FloatingPostButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Link
        to="/post"
        className="group flex items-center gap-2 px-5 py-4 rounded-full
        bg-gradient-to-r from-indigo-500 to-blue-500
        text-white font-extrabold shadow-xl shadow-indigo-500/30
        hover:shadow-indigo-500/50 transition"
      >
        <span className="bg-white/15 p-2 rounded-full group-hover:rotate-90 transition duration-300">
          <Plus size={20} />
        </span>
        <span className="hidden sm:block">Post</span>
      </Link>
    </motion.div>
  );
}
