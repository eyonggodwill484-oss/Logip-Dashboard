import { motion } from "motion/react";
import { ThumbsUp, Timer, Gauge, TrendingUp, TrendingDown } from "lucide-react";

const stats = [
  {
    icon: ThumbsUp,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    label: "Finished",
    value: "18",
    change: "+8 tasks",
    changeType: "positive",
  },
  {
    icon: Timer,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    label: "Tracked",
    value: "31h",
    change: "-6 hours",
    changeType: "negative",
  },
  {
    icon: Gauge,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    label: "Efficiency",
    value: "93%",
    change: "+12%",
    changeType: "positive",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function StatsCards() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex items-stretch border border-gray-100 rounded-xl overflow-hidden bg-white"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          variants={cardVariants}
          whileHover={{ backgroundColor: "#FAFAFA" }}
          className={`flex-1 flex items-center gap-4 px-5 py-4 transition-colors ${
            i < stats.length - 1 ? "border-r border-gray-100" : ""
          }`}
        >
          <div className={`w-10 h-10 rounded-full ${stat.iconBg} flex items-center justify-center flex-shrink-0`}>
            <stat.icon size={18} className={stat.iconColor} />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">{stat.label}</p>
            <div className="flex items-center gap-2">
              <span className="text-xl font-semibold text-gray-900">{stat.value}</span>
              <span
                className={`flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full ${
                  stat.changeType === "positive"
                    ? "text-green-600 bg-green-50"
                    : "text-red-500 bg-red-50"
                }`}
              >
                {stat.changeType === "positive" ? (
                  <TrendingUp size={10} />
                ) : (
                  <TrendingDown size={10} />
                )}
                {stat.change}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
