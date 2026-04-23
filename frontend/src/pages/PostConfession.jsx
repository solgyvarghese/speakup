import { useEffect, useState } from "react";
import api from "../api";
import Toast from "../components/Toast";
import { motion } from "framer-motion";

export default function PostConfession() {

  const [toast, setToast] = useState({ message: "", type: "" });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 2500);
  };

  const [sectors, setSectors] = useState([]);
  const [institutions, setInstitutions] = useState([]);

  const [sectorId, setSectorId] = useState("");
  const [institutionId, setInstitutionId] = useState("");
  const [visibility, setVisibility] = useState("PUBLIC");

  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Ragging");
  const [mood, setMood] = useState("Sad");

  const [image, setImage] = useState(null);
  const [audio, setAudio] = useState(null);

  const [editToken, setEditToken] = useState("");

  // Fetch sectors
  const fetchSectors = async () => {
    try {
      const res = await api.get("sectors/");
      setSectors(res.data);
    } catch {
      showToast("Failed to load sectors", "error");
    }
  };

  // Fetch institutions based on sector
  const fetchInstitutions = async (secId) => {
    try {
      const res = await api.get(`institutions/?sector=${secId}`);
      setInstitutions(res.data);
    } catch {
      showToast("Failed to load institutions", "error");
    }
  };

  // Load sectors when page loads
  useEffect(() => {
    fetchSectors();
  }, []);

  // When sector changes load institutions
  useEffect(() => {
    if (sectorId) {
      fetchInstitutions(sectorId);
      setInstitutionId("");
    } else {
      setInstitutions([]);
    }
  }, [sectorId]);

  const submitConfession = async (e) => {
    e.preventDefault();

    if (!sectorId) {
      showToast("Please select sector", "error");
      return;
    }

    if (!institutionId) {
      showToast("Please select institution", "error");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("institution", institutionId);
      formData.append("visibility", visibility);

      formData.append("content", content);
      formData.append("category", category);
      formData.append("mood", mood);

      if (image) formData.append("image", image);
      if (audio) formData.append("audio", audio);

      const res = await api.post("confessions/create/", formData);

      showToast("Confession Posted Successfully!");

      setEditToken(res.data.edit_token);

      setContent("");
      setImage(null);
      setAudio(null);

    } catch (err) {
      showToast(err.response?.data?.error || "Failed to post", "error");
    }
  };

  return (

    <div className="max-w-2xl mx-auto px-4 py-8">

      <Toast message={toast.message} type={toast.type} />

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-gray-200 p-8 rounded-2xl shadow-md"
      >

        <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
          Post a Confession
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Select your institution and share anonymously
        </p>

        <form onSubmit={submitConfession} className="grid gap-4">

          {/* Sector Dropdown */}
          <select
            value={sectorId}
            onChange={(e) => setSectorId(e.target.value)}
            className="border border-gray-200 bg-gray-50 text-gray-900 p-3 rounded-xl"
          >
            <option value="">Select Sector</option>

            {sectors.map((sector) => (
              <option key={sector.id} value={sector.id}>
                {sector.name}
              </option>
            ))}

          </select>

          {/* Institution Dropdown */}
          <select
            value={institutionId}
            onChange={(e) => setInstitutionId(e.target.value)}
            disabled={!sectorId}
            className="border border-gray-200 bg-gray-50 text-gray-900 p-3 rounded-xl disabled:bg-gray-100"
          >

            <option value="">
              {sectorId ? "Select Institution" : "Select Sector First"}
            </option>

            {institutions.map((inst) => (
              <option key={inst.id} value={inst.id}>
                {inst.name}
              </option>
            ))}

          </select>

          {/* Visibility */}
          <select
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
            className="border border-gray-200 bg-gray-50 text-gray-900 p-3 rounded-xl"
          >
            <option value="PUBLIC">Public</option>
            <option value="PRIVATE">Private</option>
          </select>

          {/* Confession Text */}
          <textarea
            placeholder="Write your confession..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border border-gray-200 p-4 rounded-xl min-h-[120px]"
          />

          {/* Category and Mood */}
          <div className="grid grid-cols-2 gap-4">

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-200 bg-gray-50 p-3 rounded-xl"
            >

              {[
                "Ragging",
                "Harassment",
                "Mental Health",
                "Academic Pressure",
                "Toxic Workplace",
                "Relationship",
                "Family",
                "Other",
              ].map((cat) => (
                <option key={cat}>{cat}</option>
              ))}

            </select>

            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="border border-gray-200 bg-gray-50 p-3 rounded-xl"
            >

              {["Happy", "Sad", "Angry", "Anxious", "Fear", "Depressed"].map(
                (m) => (
                  <option key={m}>{m}</option>
                )
              )}

            </select>

          </div>

          {/* Upload Image */}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />

          {/* Upload Audio */}
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setAudio(e.target.files[0])}
          />

          {/* Submit */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold">
            Post Confession
          </button>

        </form>

      </motion.div>

      {/* Token Display */}
      {editToken && (

        <div className="mt-6 bg-blue-50 border border-blue-200 p-5 rounded-xl">

          <h3 className="font-bold text-blue-700">
            Your Edit/Delete Token
          </h3>

          <p className="text-gray-600 mt-1">
            Save this token safely.
          </p>

          <p className="mt-3 font-mono bg-white p-3 rounded-lg border break-all">
            {editToken}
          </p>

        </div>

      )}

    </div>

  );
}