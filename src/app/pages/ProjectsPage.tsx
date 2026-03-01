import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import {
  Plus,
  Search,
  MoreHorizontal,
  Calendar,
  Users,
  TrendingUp,
} from "lucide-react";

const FLOYD =
  "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80";
const KRISTIN =
  "https://images.unsplash.com/photo-1770058428154-9eee8a6a1fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80";
const MEGAN =
  "https://images.unsplash.com/photo-1727463135262-24d04e1c562d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80";
const JAMES =
  "https://images.unsplash.com/photo-1771244678811-50c22f17c791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80";
const SARAH =
  "https://images.unsplash.com/photo-1758600587839-56ba05596c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80";

const projects = [
  {
    id: 1,
    name: "Stark Project",
    description: "Website redesign with new brand identity and improved UX flow",
    progress: 60,
    color: "#60A5FA",
    bgColor: "#EFF6FF",
    status: "Active",
    statusColor: "text-blue-500 bg-blue-50",
    deadline: "May 28, 2023",
    members: [FLOYD, KRISTIN, MEGAN],
    tasks: { done: 12, total: 20 },
    category: "active",
  },
  {
    id: 2,
    name: "7Heros Project",
    description: "Mobile app development for cross-platform deployment",
    progress: 45,
    color: "#34D399",
    bgColor: "#ECFDF5",
    status: "Active",
    statusColor: "text-green-500 bg-green-50",
    deadline: "Jun 12, 2023",
    members: [JAMES, FLOYD, SARAH, KRISTIN, MEGAN],
    tasks: { done: 9, total: 20 },
    category: "active",
  },
  {
    id: 3,
    name: "Nebula Design System",
    description: "Comprehensive component library and design tokens for scale",
    progress: 80,
    color: "#A78BFA",
    bgColor: "#F5F3FF",
    status: "Active",
    statusColor: "text-purple-500 bg-purple-50",
    deadline: "May 20, 2023",
    members: [MEGAN, KRISTIN],
    tasks: { done: 16, total: 20 },
    category: "active",
  },
  {
    id: 4,
    name: "Brand Identity",
    description: "Full brand guidelines including logo, typography and color palette",
    progress: 25,
    color: "#FB923C",
    bgColor: "#FFF7ED",
    status: "On Hold",
    statusColor: "text-orange-500 bg-orange-50",
    deadline: "Jul 5, 2023",
    members: [FLOYD, JAMES, SARAH, KRISTIN],
    tasks: { done: 5, total: 20 },
    category: "onhold",
  },
  {
    id: 5,
    name: "Analytics Dashboard",
    description: "Real-time data dashboard with interactive charts and reports",
    progress: 95,
    color: "#2DD4BF",
    bgColor: "#F0FDFA",
    status: "Completed",
    statusColor: "text-teal-500 bg-teal-50",
    deadline: "May 15, 2023",
    members: [JAMES, FLOYD, SARAH],
    tasks: { done: 19, total: 20 },
    category: "completed",
  },
  {
    id: 6,
    name: "UX Research Hub",
    description: "User research portal with testing frameworks and insight tracking",
    progress: 15,
    color: "#F472B6",
    bgColor: "#FDF2F8",
    status: "Active",
    statusColor: "text-pink-500 bg-pink-50",
    deadline: "Aug 1, 2023",
    members: [MEGAN, SARAH],
    tasks: { done: 3, total: 20 },
    category: "active",
  },
];

const tabs = [
  { key: "all", label: "All", count: 6 },
  { key: "active", label: "Active", count: 4 },
  { key: "completed", label: "Completed", count: 1 },
  { key: "onhold", label: "On Hold", count: 1 },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [showNewProject, setShowNewProject] = useState(false);

  const filtered = projects.filter((p) => {
    const matchTab = activeTab === "all" || p.category === activeTab;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="px-7 pt-7 pb-4 border-b border-gray-100 flex-shrink-0"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Projects</h1>
            <p className="text-sm text-gray-400 mt-0.5">Manage and track all your projects</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowNewProject(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
            style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
          >
            <Plus size={16} />
            New Project
          </motion.button>
        </div>
        <div className="flex items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-1">
            {tabs.map((tab) => (
              <motion.button
                key={tab.key}
                whileHover={{ backgroundColor: tab.key === activeTab ? undefined : "#F9FAFB" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === tab.key
                    ? "bg-gray-900 text-white"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeTab === tab.key
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {tab.count}
                </span>
              </motion.button>
            ))}
          </div>
          {/* Search */}
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5">
            <Search size={13} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-xs text-gray-700 placeholder-gray-400 outline-none w-36"
            />
          </div>
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="flex-1 overflow-y-auto px-7 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + search}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-4"
          >
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
                className="bg-white border border-gray-100 rounded-xl p-4 cursor-pointer transition-shadow"
              >
                {/* Card top */}
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: project.bgColor }}
                  >
                    <TrendingUp size={18} style={{ color: project.color }} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${project.statusColor}`}
                    >
                      {project.status}
                    </span>
                    <button className="text-gray-300 hover:text-gray-500 transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-gray-900 mb-1">{project.name}</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-3 line-clamp-2">
                  {project.description}
                </p>

                {/* Progress */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-gray-400">Progress</span>
                    <span className="text-[10px] font-semibold" style={{ color: project.color }}>
                      {project.progress}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: project.color }}
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={10} />
                      {project.deadline}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={10} />
                      {project.tasks.done}/{project.tasks.total} tasks
                    </span>
                  </div>
                  {/* Stacked avatars */}
                  <div className="flex -space-x-1.5">
                    {project.members.slice(0, 3).map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt="member"
                        className="w-5 h-5 rounded-full object-cover border border-white"
                      />
                    ))}
                    {project.members.length > 3 && (
                      <div className="w-5 h-5 rounded-full bg-gray-100 border border-white flex items-center justify-center">
                        <span className="text-[8px] font-medium text-gray-500">
                          +{project.members.length - 3}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-40 text-gray-400"
          >
            <Search size={32} className="mb-2 text-gray-200" />
            <p className="text-sm">No projects found</p>
          </motion.div>
        )}
      </div>

      {/* New Project Modal */}
      <AnimatePresence>
        {showNewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/30 flex items-center justify-center z-50 rounded-2xl"
            onClick={() => setShowNewProject(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl p-6 w-80 mx-4"
            >
              <h3 className="text-base font-semibold text-gray-900 mb-4">New Project</h3>
              <div className="flex flex-col gap-3">
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Project Name</label>
                  <input
                    type="text"
                    placeholder="Enter project name"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-300"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Description</label>
                  <textarea
                    placeholder="Brief project description"
                    rows={3}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-300 resize-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Deadline</label>
                  <input
                    type="date"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-300"
                  />
                </div>
                <div className="flex gap-2 mt-1">
                  <button
                    onClick={() => setShowNewProject(false)}
                    className="flex-1 py-2 rounded-lg text-sm text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowNewProject(false)}
                    className="flex-1 py-2 rounded-lg text-sm font-medium text-white"
                    style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
                  >
                    Create
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
