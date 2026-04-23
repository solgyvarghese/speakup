import { useState } from "react";
import api from "../api";
import Toast from "../components/Toast";

export default function EditDeleteToken() {
  const [id, setId] = useState("");
  const [token, setToken] = useState("");
  const [newContent, setNewContent] = useState("");

  const [toast, setToast] = useState({ message: "", type: "" });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 2500);
  };

  const editConfession = async () => {
    try {
      await api.put(`confessions/${id}/edit/`, {
        edit_token: token,
        content: newContent,
      });

      showToast("✅ Confession updated!");
      setNewContent("");
    } catch (err) {
      showToast(err.response?.data?.error || "❌ Edit failed", "error");
    }
  };

  const deleteConfession = async () => {
    try {
      await api.delete(`confessions/${id}/delete/`, {
        data: { edit_token: token },
      });

      showToast("✅ Confession deleted!");
      setId("");
      setToken("");
      setNewContent("");
    } catch (err) {
      showToast(err.response?.data?.error || "❌ Delete failed", "error");
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <Toast message={toast.message} type={toast.type} />

      <h2 className="text-2xl font-bold mb-4">Edit/Delete using Token</h2>

      <div className="bg-white p-5 rounded-xl shadow border grid gap-3">
        <input
          placeholder="Confession ID (From Home Page)"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border p-2 rounded-lg"
        />

        <input
          placeholder="Edit/Delete Token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="border p-2 rounded-lg"
        />

        <textarea
          placeholder="New content for edit"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          className="border p-2 rounded-lg min-h-[90px]"
        />

        <button
          onClick={editConfession}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
        >
          ✏️ Edit Confession
        </button>

        <button
          onClick={deleteConfession}
          className="bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
        >
          🗑 Delete Confession
        </button>
      </div>
    </div>
  );
}
