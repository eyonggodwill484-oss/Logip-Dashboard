import { motion } from "motion/react";
import { Outlet, useLocation } from "react-router";
import { Sidebar } from "./Sidebar";
import { RightPanel } from "./RightPanel";

export function Layout() {
  const location = useLocation();
  const showRightPanel = location.pathname === "/";

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-6"
      style={{ backgroundColor: "#E8E8E8" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex w-full max-w-[1100px] bg-white rounded-2xl overflow-hidden relative"
        style={{
          height: "720px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)",
        }}
      >
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden bg-white min-w-0">
          <Outlet />
        </main>
        {showRightPanel && <RightPanel />}
      </motion.div>
    </div>
  );
}