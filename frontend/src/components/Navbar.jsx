import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Home,
  PenSquare,
  Filter,
  KeyRound,
  LifeBuoy,
  Building2,
  BarChart3,
} from "lucide-react";

export default function Navbar() {

  const navItems = [
    { name: "Home", path: "/", icon: <Home size={18}/> },
    { name: "Post", path: "/post", icon: <PenSquare size={18}/> },
    { name: "Filter", path: "/filter", icon: <Filter size={18}/> },
    { name: "Edit", path: "/token", icon: <KeyRound size={18}/> },
    { name: "Institution", path: "/institution", icon: <Building2 size={18}/> },
    { name: "Insights", path: "/insights", icon: <BarChart3 size={18}/> },
    { name: "Help", path: "/help", icon: <LifeBuoy size={18}/> },
  ];

  return (

    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm"
    >

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">

          <div className="p-2 rounded-xl bg-blue-100 border border-blue-200">
            <Shield className="text-blue-600"/>
          </div>

          <div>
            <h1 className="text-lg font-bold text-gray-900">
              SpeakUp
            </h1>

            <p className="text-xs text-gray-500 -mt-1">
              Silent Struggles
            </p>
          </div>

        </div>

        {/* NAV MENU */}

        <div className="hidden md:flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-xl p-1">

          {navItems.map((item)=>(
            <NavLink
              key={item.path}
              to={item.path}

              className={({isActive}) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-200"}`
              }

            >

              {item.icon}

              {item.name}

            </NavLink>
          ))}

        </div>

        {/* ADMIN BUTTON */}

        <a
          href="http://127.0.0.1:8000/admin/"
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
        >

          Admin

        </a>

      </div>


      {/* MOBILE MENU */}

      <div className="md:hidden px-4 pb-4">

        <div className="flex gap-2 overflow-x-auto bg-gray-100 border border-gray-200 rounded-xl p-2">

          {navItems.map((item)=>(
            <NavLink
              key={item.path}
              to={item.path}

              className={({isActive}) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition
                ${isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-200"}`
              }

            >

              {item.icon}

              {item.name}

            </NavLink>
          ))}

        </div>

      </div>

    </motion.nav>

  );
}