import { motion } from "motion/react";
import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  type TooltipProps,
} from "recharts";
import { ChevronDown } from "lucide-react";

const data = [
  { x: "01", thisMonth: 4, lastMonth: 5 },
  { x: "02", thisMonth: 3, lastMonth: 6 },
  { x: "03", thisMonth: 7, lastMonth: 6 },
  { x: "04", thisMonth: 5, lastMonth: 8 },
  { x: "05", thisMonth: 8, lastMonth: 6 },
  { x: "06", thisMonth: 6, lastMonth: 5 },
  { x: "07", thisMonth: 9, lastMonth: 7 },
];

function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl px-4 py-3 shadow-xl" style={{ background: "#1E2D45" }}>
        <p className="text-xs text-gray-300 mb-2">
          {label === "03" ? "03 May 2023" : `${label} May 2023`}
        </p>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1 h-3 rounded-full bg-blue-400" />
          <span className="text-xs text-gray-300">This month</span>
          <span className="text-xs font-semibold text-white ml-2">
            {payload[0]?.value}h
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1 h-3 rounded-full bg-orange-400" />
          <span className="text-xs text-gray-300">Last month</span>
          <span className="text-xs font-semibold text-white ml-2">
            {payload[1]?.value}h
          </span>
        </div>
      </div>
    );
  }
  return null;
}

export function PerformanceChart() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-xl border border-gray-100 px-5 py-4"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">Performance</h3>
        <div className="relative">
          <motion.button
            whileHover={{ backgroundColor: "#F3F4F6" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors"
          >
            01-07 May
            <ChevronDown size={12} />
          </motion.button>
          {showDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-lg z-10 py-1"
            >
              {["01-07 May", "08-14 May", "15-21 May", "22-28 May"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => setShowDropdown(false)}
                  className="block w-full text-left px-4 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scaleY: 0.8 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        style={{ transformOrigin: "bottom" }}
      >
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="thisMonthGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#93C5FD" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#93C5FD" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="lastMonthGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FDBA74" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FDBA74" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
            <XAxis
              dataKey="x"
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `0${v}`}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}h`}
              domain={[0, 12]}
              ticks={[0, 2, 4, 6, 8, 10, 12]}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: "#E5E7EB", strokeWidth: 1, strokeDasharray: "4 4" }}
            />
            <Area
              type="monotone"
              dataKey="thisMonth"
              stroke="#93C5FD"
              strokeWidth={2.5}
              fill="url(#thisMonthGrad)"
              dot={false}
              activeDot={{ r: 4, fill: "#93C5FD", stroke: "white", strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="lastMonth"
              stroke="#FDBA74"
              strokeWidth={2.5}
              fill="url(#lastMonthGrad)"
              dot={false}
              activeDot={{ r: 4, fill: "#FDBA74", stroke: "white", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}
