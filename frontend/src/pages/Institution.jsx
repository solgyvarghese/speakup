import { useEffect, useState } from "react";
import api from "../api";
import { motion } from "framer-motion";

export default function Institution() {
  const [sectors, setSectors] = useState([]);
  const [institutions, setInstitutions] = useState([]);
  const [confessions, setConfessions] = useState([]);

  const [selectedSector, setSelectedSector] = useState("");
  const [selectedInstitution, setSelectedInstitution] = useState("");

  // Load sectors
  useEffect(() => {
    api.get("sectors/")
      .then(res => setSectors(res.data))
      .catch(err => console.error(err));
  }, []);

  // Load institutions when sector changes
  useEffect(() => {
    if (selectedSector) {
      api.get(`institutions/?sector=${selectedSector}`)
        .then(res => setInstitutions(res.data))
        .catch(err => console.error(err));
    } else {
      setInstitutions([]);
      setSelectedInstitution("");
      setConfessions([]);
    }
  }, [selectedSector]);

  // Load public confessions when institution changes
  useEffect(() => {
    if (selectedInstitution) {
      api.get(`confessions/institution/${selectedInstitution}/public/`)
        .then(res => setConfessions(res.data))
        .catch(err => console.error(err));
    } else {
      setConfessions([]);
    }
  }, [selectedInstitution]);

  return (
    <div className="max-w-5xl mx-auto px-4">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6 text-white"
      >
        Institution-wise Confessions
      </motion.h1>

      {/* Sector */}
      <div className="mb-4">
        <label className="block text-gray-300 mb-1">Select Sector</label>
        <select
          value={selectedSector}
          onChange={e => setSelectedSector(e.target.value)}
          className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white"
        >
          <option value="">-- Select Sector --</option>
          {sectors.map(s => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Institution */}
      <div className="mb-6">
        <label className="block text-gray-300 mb-1">Select Institution</label>
        <select
          value={selectedInstitution}
          onChange={e => setSelectedInstitution(e.target.value)}
          className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white"
          disabled={!institutions.length}
        >
          <option value="">-- Select Institution --</option>
          {institutions.map(i => (
            <option key={i.id} value={i.id}>
              {i.name}
            </option>
          ))}
        </select>
      </div>

      {/* Confessions */}
      {confessions.length === 0 && selectedInstitution && (
        <p className="text-gray-400">No public confessions for this institution.</p>
      )}

      <div className="space-y-4">
        {confessions.map(c => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-5"
          >
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>{c.category}</span>
              <span>{c.mood}</span>
            </div>
            <p className="text-gray-200">{c.content}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
