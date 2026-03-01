import { motion } from "motion/react";
import { useState } from "react";
import {
  Phone,
  Video,
  MoreHorizontal,
  Paperclip,
  Smile,
  Mic,
  Download,
} from "lucide-react";

const MEGAN_URL =
  "https://images.unsplash.com/photo-1727463135262-24d04e1c562d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwZ2xhc3NlcyUyMHBvcnRyYWl0JTIwYXZhdGFyfGVufDF8fHx8MTc3MjMyNjk0M3ww&ixlib=rb-4.1.0&q=80&w=400";

const FLOYD_URL =
  "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjI3MTIyM3ww&ixlib=rb-4.1.0&q=80&w=400";

const KRISTIN_URL =
  "https://images.unsplash.com/photo-1770058428154-9eee8a6a1fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NzIyODM5ODR8MA&ixlib=rb-4.1.0&q=80&w=400";

const activities = [
  {
    id: 1,
    avatar: FLOYD_URL,
    name: "Floyd Miles",
    time: "10:15 AM",
    action: "Commented on",
    project: "Stark Project",
    message:
      "Hi! Next week we'll start a new project. I'll tell you all the details later",
    emoji: "👍",
  },
  {
    id: 2,
    avatar: null,
    initials: "GH",
    name: "Guy Hawkins",
    time: "10:15 AM",
    action: "Added a file to",
    project: "7Heros Project",
    file: {
      icon: "F",
      name: "Homepage.fig",
      size: "13.4 Mb",
    },
  },
  {
    id: 3,
    avatar: KRISTIN_URL,
    name: "Kristin Watson",
    time: "10:15 AM",
    action: "Commented on",
    project: "7Heros Project",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function RightPanel() {
  const [message, setMessage] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col w-[270px] min-w-[270px] h-full bg-white rounded-r-2xl border-l border-gray-100"
    >
      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="flex flex-col items-center py-6 px-4 border-b border-gray-100"
      >
        <div className="relative mb-3">
          <img
            src={MEGAN_URL}
            alt="Megan Norton"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-white" />
        </div>
        <p className="text-sm font-semibold text-gray-900">Megan Norton</p>
        <p className="text-xs text-gray-400 mt-0.5">@megnorton</p>
        <div className="flex items-center gap-4 mt-4">
          {[Phone, Video, MoreHorizontal].map((Icon, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1, backgroundColor: "#F3F4F6" }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Icon size={15} />
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Activity */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-gray-500 text-center mb-3">Activity</p>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4"
          >
            {activities.map((activity) => (
              <motion.div key={activity.id} variants={itemVariants} className="flex gap-2.5">
                {/* Avatar */}
                <div className="flex-shrink-0 mt-0.5">
                  {activity.avatar ? (
                    <img
                      src={activity.avatar}
                      alt={activity.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-xs font-semibold text-green-600">
                        {activity.initials}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1 mb-0.5">
                    <p className="text-xs font-semibold text-gray-900 leading-tight">
                      {activity.name}
                    </p>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">{activity.time}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mb-1.5 leading-tight">
                    {activity.action}{" "}
                    <span className="text-blue-500 font-medium">{activity.project}</span>
                  </p>

                  {/* Message bubble */}
                  {activity.message && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                      className="bg-gray-50 rounded-xl rounded-tl-none px-3 py-2 relative"
                    >
                      <p className="text-xs text-gray-700 leading-relaxed">{activity.message}</p>
                      {activity.emoji && (
                        <div className="absolute -bottom-2 right-2 text-sm">
                          {activity.emoji}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* File attachment */}
                  {activity.file && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                      className="flex items-center gap-2.5 bg-blue-50 rounded-xl px-3 py-2.5 mt-1"
                    >
                      <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-white">F</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-800 truncate">
                          {activity.file.name}
                        </p>
                        <p className="text-[10px] text-gray-400">{activity.file.size}</p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0"
                      >
                        <Download size={11} className="text-blue-500" />
                      </motion.button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Message Input */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="px-4 py-3 border-t border-gray-100"
      >
        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
          <Paperclip size={14} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a message"
            className="flex-1 bg-transparent text-xs text-gray-700 placeholder-gray-400 outline-none min-w-0"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Smile size={14} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Mic size={14} />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
