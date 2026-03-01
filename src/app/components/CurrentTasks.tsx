import { motion } from "motion/react";
import { useState } from "react";
import {
  Star,
  Search,
  Monitor,
  MoreHorizontal,
  ChevronDown,
} from "lucide-react";

const tasks = [
  {
    id: 1,
    icon: Star,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-400",
    name: "Product Review for UI8 Market",
    status: "In progress",
    statusColor: "#F97316",
    hours: "4h",
  },
  {
    id: 2,
    icon: Search,
    iconBg: "bg-yellow-50",
    iconColor: "text-yellow-400",
    name: "UX Research for Product",
    status: "On hold",
    statusColor: "#9CA3AF",
    hours: "8h",
  },
  {
    id: 3,
    icon: Monitor,
    iconBg: "bg-green-50",
    iconColor: "text-green-400",
    name: "App design and development",
    status: "Done",
    statusColor: "#22C55E",
    hours: "32h",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const rowVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export function CurrentTasks() {
  const [selectedPeriod, setSelectedPeriod] = useState("Week");
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="bg-white rounded-xl border border-gray-100 px-5 py-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-gray-900">Current Tasks</h3>
          <span className="text-xs text-gray-400">Done 30%</span>
        </div>
        <div className="relative">
          <motion.button
            whileHover={{ backgroundColor: "#F3F4F6" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors"
          >
            {selectedPeriod}
            <ChevronDown size={12} />
          </motion.button>
          {showDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-lg z-10 py-1"
            >
              {["Day", "Week", "Month"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelectedPeriod(opt); setShowDropdown(false); }}
                  className="block w-full text-left px-4 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Task Rows */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-1"
      >
        {tasks.map((task, i) => (
          <motion.div
            key={task.id}
            variants={rowVariants}
            whileHover={{ backgroundColor: "#FAFAFA" }}
            className={`flex items-center gap-4 px-2 py-2.5 rounded-lg transition-colors ${
              i < tasks.length - 1 ? "border-b border-gray-50" : ""
            }`}
          >
            <div className={`w-9 h-9 rounded-xl ${task.iconBg} flex items-center justify-center flex-shrink-0`}>
              <task.icon size={15} className={task.iconColor} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-800 truncate">{task.name}</p>
            </div>
            <div className="flex items-center gap-1.5 min-w-[90px]">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: task.statusColor }}
              />
              <span className="text-xs text-gray-500">{task.status}</span>
            </div>
            <div className="flex items-center gap-1 min-w-[40px]">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
              <span className="text-xs text-gray-400">{task.hours}</span>
            </div>
            <motion.button
              whileHover={{ color: "#374151" }}
              className="text-gray-300 hover:text-gray-500 transition-colors"
            >
              <MoreHorizontal size={16} />
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
