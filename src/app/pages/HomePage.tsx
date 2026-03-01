import { motion } from "motion/react";
import { Calendar } from "lucide-react";
import { StatsCards } from "../components/StatsCards";
import { PerformanceChart } from "../components/PerformanceChart";
import { CurrentTasks } from "../components/CurrentTasks";

export function HomePage() {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="px-7 pt-7 pb-4 border-b border-gray-100 flex-shrink-0"
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Hello, Margaret</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              Track team progress here. You almost reached your goal!
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>16 May, 2023</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <Calendar size={15} className="text-gray-400" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="px-7 py-4 flex-shrink-0">
        <StatsCards />
      </div>

      {/* Performance Chart */}
      <div className="px-7 pb-4 flex-shrink-0">
        <PerformanceChart />
      </div>

      {/* Current Tasks */}
      <div className="px-7 pb-7 flex-shrink-0">
        <CurrentTasks />
      </div>
    </div>
  );
}
