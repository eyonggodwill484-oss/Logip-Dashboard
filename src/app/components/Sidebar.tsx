import { motion } from "motion/react";
import { NavLink, useNavigate } from "react-router";
import {
  Home,
  LayoutGrid,
  CheckSquare,
  Users,
  Settings,
  HelpCircle,
  LogOut,
  Plus,
  Zap,
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", path: "/", hasPlus: false },
  { icon: LayoutGrid, label: "Projects", path: "/projects", hasPlus: true },
  { icon: CheckSquare, label: "Tasks", path: "/tasks", hasPlus: true },
  { icon: Users, label: "Team", path: "/team", hasPlus: false },
  { icon: Settings, label: "Settings", path: "/settings", hasPlus: false },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function Sidebar() {
  const navigate = useNavigate();

  return (
    <motion.aside
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col w-[185px] min-w-[185px] border-r border-gray-100 h-full py-6 px-4 bg-white rounded-l-2xl"
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-2 mb-8 px-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div className="flex items-center gap-0.5">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="w-2 h-2 rounded-sm bg-orange-400" />
            <div className="w-2 h-2 rounded-sm bg-blue-400" />
            <div className="w-2 h-2 rounded-sm bg-teal-400" />
            <div className="w-2 h-2 rounded-sm bg-purple-400" />
          </div>
        </div>
        <span className="text-[17px] font-semibold text-gray-900 tracking-tight">logip</span>
      </motion.div>

      {/* Nav Items */}
      <motion.nav
        className="flex-1 flex flex-col gap-1"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {navItems.map((item) => (
          <motion.div
            key={item.label}
            variants={itemVariants}
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <NavLink to={item.path} end={item.path === "/"}>
              {({ isActive }) => (
                <div
                  className={`flex items-center justify-between w-full px-3 py-2 rounded-lg transition-colors text-sm cursor-pointer ${
                    isActive
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon
                      size={16}
                      className={isActive ? "text-gray-800" : "text-gray-400"}
                    />
                    <span className={isActive ? "font-medium" : ""}>{item.label}</span>
                  </div>
                  {item.hasPlus && (
                    <Plus
                      size={14}
                      className={isActive ? "text-gray-500" : "text-gray-300"}
                    />
                  )}
                </div>
              )}
            </NavLink>
          </motion.div>
        ))}
      </motion.nav>

      {/* Upgrade Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mt-4 mb-4 bg-gray-50 rounded-xl p-4 text-center"
      >
        <div className="flex justify-center mb-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <Zap size={14} className="text-blue-500" />
          </div>
        </div>
        <p className="text-xs font-semibold text-gray-800 mb-1">Upgrade to Pro</p>
        <p className="text-xs text-gray-400 mb-3 leading-relaxed">
          Get 1 month free and unlock
        </p>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-1.5 rounded-lg text-xs font-medium text-white"
          style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
        >
          Upgrade
        </motion.button>
      </motion.div>

      {/* Bottom Links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="flex flex-col gap-1"
      >
        <NavLink to="/settings">
          {({ isActive }) => (
            <div
              className={`flex items-center gap-3 px-3 py-2 text-xs rounded-lg cursor-pointer transition-colors ${
                isActive
                  ? "text-gray-700 bg-gray-50"
                  : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
              }`}
            >
              <HelpCircle size={14} />
              Help & information
            </div>
          )}
        </NavLink>
        <button className="flex items-center gap-3 px-3 py-2 text-xs text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
          <LogOut size={14} />
          Log out
        </button>
      </motion.div>
    </motion.aside>
  );
}
