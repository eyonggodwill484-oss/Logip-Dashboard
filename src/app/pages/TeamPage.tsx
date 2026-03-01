import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import {
  Search,
  Plus,
  Mail,
  MoreHorizontal,
  Star,
  MessageSquare,
  Phone,
  Shield,
  UserCheck,
  Users,
  ChevronDown,
  X,
} from "lucide-react";

const FLOYD = "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";
const KRISTIN = "https://images.unsplash.com/photo-1770058428154-9eee8a6a1fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";
const MEGAN = "https://images.unsplash.com/photo-1727463135262-24d04e1c562d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";
const JAMES = "https://images.unsplash.com/photo-1771244678811-50c22f17c791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";
const SARAH = "https://images.unsplash.com/photo-1758600587839-56ba05596c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";
const GUY = "https://images.unsplash.com/photo-1678726716469-91f527c06e54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";
const ANNA = "https://images.unsplash.com/photo-1626784579980-db39c1a13aa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";
const TYLER = "https://images.unsplash.com/photo-1737574107736-9e02ca5d5387?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";
const RACHEL = "https://images.unsplash.com/photo-1695996660160-366ff8d602c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";

type Role = "Admin" | "Designer" | "Developer" | "Manager" | "Researcher";
type Status = "Online" | "Away" | "Offline";

interface Member {
  id: number;
  name: string;
  username: string;
  role: Role;
  avatar: string;
  status: Status;
  email: string;
  projects: number;
  tasks: number;
  rating: number;
  department: string;
  joined: string;
}

const statusDot: Record<Status, string> = {
  Online: "bg-green-400",
  Away: "bg-yellow-400",
  Offline: "bg-gray-300",
};

const roleColors: Record<Role, string> = {
  Admin: "text-purple-600 bg-purple-50",
  Designer: "text-blue-600 bg-blue-50",
  Developer: "text-green-600 bg-green-50",
  Manager: "text-orange-600 bg-orange-50",
  Researcher: "text-pink-600 bg-pink-50",
};

const members: Member[] = [
  { id: 1, name: "Margaret Johnson", username: "@margaretj", role: "Admin", avatar: MEGAN, status: "Online", email: "margaret@logip.io", projects: 8, tasks: 24, rating: 4.9, department: "Product", joined: "Jan 2022" },
  { id: 2, name: "Floyd Miles", username: "@floydm", role: "Developer", avatar: FLOYD, status: "Online", email: "floyd@logip.io", projects: 6, tasks: 18, rating: 4.7, department: "Engineering", joined: "Mar 2022" },
  { id: 3, name: "Kristin Watson", username: "@kristinw", role: "Designer", avatar: KRISTIN, status: "Away", email: "kristin@logip.io", projects: 5, tasks: 12, rating: 4.8, department: "Design", joined: "Feb 2022" },
  { id: 4, name: "James Wright", username: "@jamesw", role: "Developer", avatar: JAMES, status: "Online", email: "james@logip.io", projects: 7, tasks: 21, rating: 4.6, department: "Engineering", joined: "Apr 2022" },
  { id: 5, name: "Sarah Mitchell", username: "@sarahm", role: "Manager", avatar: SARAH, status: "Offline", email: "sarah@logip.io", projects: 9, tasks: 30, rating: 4.9, department: "Operations", joined: "Jan 2022" },
  { id: 6, name: "Guy Hawkins", username: "@guyh", role: "Designer", avatar: GUY, status: "Online", email: "guy@logip.io", projects: 4, tasks: 10, rating: 4.5, department: "Design", joined: "Jun 2022" },
  { id: 7, name: "Anna Clarke", username: "@annac", role: "Researcher", avatar: ANNA, status: "Online", email: "anna@logip.io", projects: 3, tasks: 8, rating: 4.7, department: "Research", joined: "Aug 2022" },
  { id: 8, name: "Tyler Brooks", username: "@tylerb", role: "Developer", avatar: TYLER, status: "Away", email: "tyler@logip.io", projects: 5, tasks: 16, rating: 4.4, department: "Engineering", joined: "Sep 2022" },
  { id: 9, name: "Rachel Green", username: "@rachelg", role: "Designer", avatar: RACHEL, status: "Online", email: "rachel@logip.io", projects: 4, tasks: 11, rating: 4.6, department: "Design", joined: "Oct 2022" },
];

const departmentStats = [
  { label: "Engineering", count: 3, color: "#60A5FA" },
  { label: "Design", count: 3, color: "#A78BFA" },
  { label: "Product", count: 1, color: "#34D399" },
  { label: "Operations", count: 1, color: "#F97316" },
  { label: "Research", count: 1, color: "#F472B6" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
};

function InviteModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Developer");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!email.trim()) return;
    setSent(true);
    setTimeout(() => { setSent(false); onClose(); }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/30 flex items-center justify-center z-50 rounded-2xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 10 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl p-6 w-96 mx-4"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-gray-900">Invite Team Member</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={16} />
          </button>
        </div>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-6 gap-2"
          >
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
              <UserCheck size={22} className="text-green-500" />
            </div>
            <p className="text-sm font-semibold text-gray-800">Invitation Sent!</p>
            <p className="text-xs text-gray-400">We've sent an invite to {email}</p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="colleague@company.com"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-300"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Role</label>
              <div className="relative">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-300 appearance-none bg-white"
                >
                  {["Admin", "Designer", "Developer", "Manager", "Researcher"].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Personal Message (optional)</label>
              <textarea
                placeholder="Add a personal note..."
                rows={2}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-300 resize-none"
              />
            </div>
            <div className="flex gap-2 mt-1">
              <button
                onClick={onClose}
                className="flex-1 py-2 rounded-lg text-sm text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSend}
                className="flex-1 py-2 rounded-lg text-sm font-medium text-white flex items-center justify-center gap-1.5"
                style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
              >
                <Mail size={14} />
                Send Invite
              </motion.button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function TeamPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | Role>("All");
  const [showInvite, setShowInvite] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const filtered = members.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || m.role === filter;
    return matchSearch && matchFilter;
  });

  const onlineCount = members.filter((m) => m.status === "Online").length;

  return (
    <div className="flex flex-col h-full overflow-hidden relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="px-7 pt-7 pb-4 border-b border-gray-100 flex-shrink-0"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Team</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              {members.length} members · <span className="text-green-500">{onlineCount} online</span>
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowInvite(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
            style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
          >
            <Plus size={15} />
            Invite Member
          </motion.button>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-3 mb-4">
          {departmentStats.map((dept) => (
            <div key={dept.label} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dept.color }} />
              <span className="text-xs text-gray-500">{dept.label}</span>
              <span className="text-xs font-semibold text-gray-700">{dept.count}</span>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5 flex-1 max-w-xs">
            <Search size={13} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search members..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-xs text-gray-700 placeholder-gray-400 outline-none flex-1"
            />
          </div>
          <div className="flex items-center gap-1">
            {(["All", "Admin", "Designer", "Developer", "Manager", "Researcher"] as const).map(
              (f) => (
                <motion.button
                  key={f}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    filter === f
                      ? "bg-gray-900 text-white"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {f}
                </motion.button>
              )
            )}
          </div>
        </div>
      </motion.div>

      {/* Members Grid */}
      <div className="flex-1 overflow-y-auto px-7 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={filter + search}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 gap-3"
          >
            {filtered.map((member) => (
              <motion.div
                key={member.id}
                variants={cardVariants}
                whileHover={{ y: -3, boxShadow: "0 10px 28px rgba(0,0,0,0.09)" }}
                onClick={() => setSelectedMember(member)}
                className="bg-white border border-gray-100 rounded-2xl p-4 cursor-pointer transition-shadow"
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-3">
                  <div className="relative">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div
                      className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${statusDot[member.status]}`}
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${roleColors[member.role]}`}>
                      {member.role}
                    </span>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="text-gray-300 hover:text-gray-500"
                    >
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </div>

                {/* Info */}
                <p className="text-sm font-semibold text-gray-900 leading-tight">{member.name}</p>
                <p className="text-xs text-gray-400 mt-0.5 mb-3">{member.username} · {member.department}</p>

                {/* Rating + stats */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    <Star size={11} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-semibold text-gray-700">{member.rating}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Users size={10} />
                      {member.projects} projects
                    </span>
                    <span className="flex items-center gap-1">
                      <Shield size={10} />
                      {member.tasks} tasks
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-gray-50">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <MessageSquare size={11} />
                    Message
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center w-8 h-8 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
                  >
                    <Phone size={11} />
                  </motion.button>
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
            <Users size={32} className="mb-2 text-gray-200" />
            <p className="text-sm">No members found</p>
          </motion.div>
        )}
      </div>

      {/* Member Detail Drawer */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/30 flex items-center justify-center z-50 rounded-2xl"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-64 bg-white rounded-r-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-900">Member Profile</span>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Profile */}
              <div className="flex flex-col items-center px-5 py-5 border-b border-gray-100">
                <div className="relative mb-3">
                  <img
                    src={selectedMember.avatar}
                    alt={selectedMember.name}
                    className="w-16 h-16 rounded-2xl object-cover"
                  />
                  <div
                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${statusDot[selectedMember.status]}`}
                  />
                </div>
                <p className="text-sm font-semibold text-gray-900 text-center">{selectedMember.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{selectedMember.username}</p>
                <span className={`mt-2 text-[10px] font-medium px-2.5 py-0.5 rounded-full ${roleColors[selectedMember.role]}`}>
                  {selectedMember.role}
                </span>
              </div>

              {/* Details */}
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <div className="flex flex-col gap-4">
                  {[
                    { label: "Department", value: selectedMember.department },
                    { label: "Email", value: selectedMember.email },
                    { label: "Joined", value: selectedMember.joined },
                    { label: "Status", value: selectedMember.status },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">{item.label}</p>
                      <p className="text-xs font-medium text-gray-800">{item.value}</p>
                    </div>
                  ))}

                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {[
                      { label: "Projects", value: selectedMember.projects },
                      { label: "Tasks", value: selectedMember.tasks },
                      { label: "Rating", value: selectedMember.rating },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-gray-50 rounded-xl p-3 text-center">
                        <p className="text-sm font-semibold text-gray-900">{stat.value}</p>
                        <p className="text-[10px] text-gray-400">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-5 py-4 border-t border-gray-100 flex flex-col gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-2 rounded-xl text-sm font-medium text-white"
                  style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
                >
                  Send Message
                </motion.button>
                <button className="w-full py-2 rounded-xl text-sm text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors">
                  View Full Profile
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Invite Modal */}
      <AnimatePresence>
        {showInvite && <InviteModal onClose={() => setShowInvite(false)} />}
      </AnimatePresence>
    </div>
  );
}
