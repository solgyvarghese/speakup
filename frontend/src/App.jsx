import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import FloatingPostButton from "./components/FloatingPostButton";

import Home from "./pages/Home";
import PostConfession from "./pages/PostConfession";
import FilterCategory from "./pages/FilterCategory";
import EditDeleteToken from "./pages/EditDeleteToken";
import HelpResources from "./pages/HelpResources";
import Institution from "./pages/Institution";
import Insights from "./pages/Insights";

export default function App() {
  return (
    <Router>

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-10 min-h-screen">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/post" element={<PostConfession />} />

          <Route path="/filter" element={<FilterCategory />} />

          <Route path="/token" element={<EditDeleteToken />} />

          <Route path="/help" element={<HelpResources />} />

          <Route path="/institution" element={<Institution />} />

          <Route path="/insights" element={<Insights />} />

        </Routes>

      </main>

      {/* FLOATING BUTTON */}
      <FloatingPostButton />

    </Router>
  );
}