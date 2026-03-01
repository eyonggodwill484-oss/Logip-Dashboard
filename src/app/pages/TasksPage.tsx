import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, MoreHorizontal, Calendar, MessageSquare, Paperclip, Search, Filter } from "lucide-react";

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
const GUY =
  "https://images.unsplash.com/photo-1723189039510-3dae5b8bc8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80";

type Priority = "High" | "Medium" | "Low";

interface Task {
  id: string;
  title: string;
  priority: Priority;
  avatar: string;
  due: string;
  comments: number;
  attachments: number;
  tags?: string[];
}

interface Column {
  id: string;
  title: string;
  color: string;
  bgColor: string;
  dotColor: string;
  tasks: Task[];
}

const initialColumns: Column[] = [
  {
    id: "todo",
    title: "To Do",
    color: "#6B7280",
    bgColor: "#F9FAFB",
    dotColor: "#9CA3AF",
    tasks: [
      { id: "t1", title: "Create wireframes for mobile onboarding", priority: "High", avatar: FLOYD, due: "May 20", comments: 3, attachments: 2, tags: ["Design"] },
      { id: "t2", title: "Write API documentation for v2", priority: "Medium", avatar: GUY, due: "May 22", comments: 1, attachments: 0, tags: ["Dev"] },
      { id: "t3", title: "Set up CI/CD pipeline", priority: "Low", avatar: JAMES, due: "May 25", comments: 0, attachments: 1, tags: ["DevOps"] },
    ],
  },
  {
    id: "inprogress",
    title: "In Progress",
    color: "#F97316",
    bgColor: "#FFF7ED",
    dotColor: "#F97316",
    tasks: [
      { id: "t4", title: "Product Review for UI8 Market", priority: "High", avatar: MEGAN, due: "May 18", comments: 5, attachments: 3, tags: ["Review"] },
      { id: "t5", title: "UX Research for Product roadmap", priority: "Medium", avatar: SARAH, due: "May 19", comments: 2, attachments: 0, tags: ["Research"] },
      { id: "t6", title: "App design and development sprint", priority: "High", avatar: KRISTIN, due: "May 20", comments: 8, attachments: 5, tags: ["Dev"] },
    ],
  },
  {
    id: "review",
    title: "Review",
    color: "#8B5CF6",
    bgColor: "#F5F3FF",
    dotColor: "#8B5CF6",
    tasks: [
      { id: "t7", title: "Brand identity guidelines document", priority: "Medium", avatar: SARAH, due: "May 17", comments: 4, attachments: 2, tags: ["Design"] },
      { id: "t8", title: "Analytics dashboard prototype", priority: "Low", avatar: JAMES, due: "May 17", comments: 1, attachments: 1, tags: ["Design"] },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "#22C55E",
    bgColor: "#F0FDF4",
    dotColor: "#22C55E",
    tasks: [
      { id: "t9", title: "Homepage redesign final delivery", priority: "High", avatar: MEGAN, due: "May 14", comments: 6, attachments: 4, tags: ["Design"] },
      { id: "t10", title: "User flow mapping and validation", priority: "Medium", avatar: FLOYD, due: "May 13", comments: 2, attachments: 0, tags: ["UX"] },
      { id: "t11", title: "Component library setup in Storybook", priority: "Low", avatar: GUY, due: "May 12", comments: 3, attachments: 1, tags: ["Dev"] },
      { id: "t12", title: "Sprint planning and retrospective", priority: "Low", avatar: KRISTIN, due: "May 11", comments: 0, attachments: 0, tags: ["PM"] },
    ],
  },
];

const priorityBadge: Record<Priority, string> = {
  High: "text-red-500 bg-red-50",
  Medium: "text-yellow-600 bg-yellow-50",
  Low: "text-green-600 bg-green-50",
};

const tagColors = ["bg-blue-50 text-blue-500", "bg-purple-50 text-purple-500", "bg-teal-50 text-teal-500", "bg-pink-50 text-pink-500", "bg-orange-50 text-orange-500"];

function TaskCard({ task, colId }: { task: Task; colId: string }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2, boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}
      className={`bg-white rounded-xl p-3 border border-gray-100 cursor-pointer transition-shadow ${colId === "done" ? "opacity-70" : ""}`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          {task.tags?.map((tag, i) => (
            <span key={tag} className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${tagColors[i % tagColors.length]}`}>
              {tag}
            </span>
          ))}
        </div>
        <button className="text-gray-300 hover:text-gray-500 flex-shrink-0 ml-1">
          <MoreHorizontal size={13} />
        </button>
      </div>

      <p className={`text-xs font-medium text-gray-800 leading-relaxed mb-2.5 ${colId === "done" ? "line-through text-gray-400" : ""}`}>
        {task.title}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={task.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
          <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${priorityBadge[task.priority]}`}>
            {task.priority}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-400">
          <span className="flex items-center gap-0.5">
            <Calendar size={9} />
            {task.due}
          </span>
          {task.comments > 0 && (
            <span className="flex items-center gap-0.5">
              <MessageSquare size={9} />
              {task.comments}
            </span>
          )}
          {task.attachments > 0 && (
            <span className="flex items-center gap-0.5">
              <Paperclip size={9} />
              {task.attachments}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function TasksPage() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [search, setSearch] = useState("");
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleAddTask = (colId: string) => {
    if (!newTaskTitle.trim()) {
      setAddingTo(null);
      return;
    }
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId
          ? {
              ...col,
              tasks: [
                ...col.tasks,
                {
                  id: `new-${Date.now()}`,
                  title: newTaskTitle,
                  priority: "Medium",
                  avatar: MEGAN,
                  due: "Jun 1",
                  comments: 0,
                  attachments: 0,
                  tags: ["New"],
                },
              ],
            }
          : col
      )
    );
    setNewTaskTitle("");
    setAddingTo(null);
  };

  const filterTasks = (tasks: Task[]) =>
    tasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="px-6 pt-7 pb-4 border-b border-gray-100 flex-shrink-0"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Tasks</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              {columns.reduce((a, c) => a + c.tasks.length, 0)} tasks across {columns.length} stages
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5">
              <Search size={12} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent text-xs text-gray-700 placeholder-gray-400 outline-none w-28"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <Filter size={12} />
              Filter
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden px-6 py-4">
        <div className="flex gap-4 h-full" style={{ minWidth: "fit-content" }}>
          {columns.map((col, colIdx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: colIdx * 0.1 }}
              className="flex flex-col w-[200px] flex-shrink-0 h-full"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.dotColor }} />
                  <span className="text-xs font-semibold text-gray-700">{col.title}</span>
                  <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">
                    {filterTasks(col.tasks).length}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => { setAddingTo(col.id); setNewTaskTitle(""); }}
                  className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <Plus size={11} className="text-gray-500" />
                </motion.button>
              </div>

              {/* Column Body */}
              <div
                className="flex-1 overflow-y-auto rounded-xl p-2 flex flex-col gap-2"
                style={{ backgroundColor: col.bgColor }}
              >
                <AnimatePresence mode="popLayout">
                  {filterTasks(col.tasks).map((task) => (
                    <TaskCard key={task.id} task={task} colId={col.id} />
                  ))}
                </AnimatePresence>

                {/* Add task input */}
                <AnimatePresence>
                  {addingTo === col.id && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-white rounded-xl p-3 border border-indigo-200 shadow-sm"
                    >
                      <input
                        autoFocus
                        type="text"
                        placeholder="Task name..."
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleAddTask(col.id);
                          if (e.key === "Escape") setAddingTo(null);
                        }}
                        className="w-full text-xs text-gray-700 placeholder-gray-400 outline-none mb-2"
                      />
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleAddTask(col.id)}
                          className="flex-1 py-1 rounded-lg text-[10px] font-medium text-white bg-indigo-500 hover:bg-indigo-600 transition-colors"
                        >
                          Add
                        </button>
                        <button
                          onClick={() => setAddingTo(null)}
                          className="flex-1 py-1 rounded-lg text-[10px] text-gray-500 bg-gray-100 hover:bg-gray-200 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {filterTasks(col.tasks).length === 0 && addingTo !== col.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-6 text-gray-300"
                  >
                    <div className="w-8 h-8 rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center mb-2">
                      <Plus size={12} />
                    </div>
                    <p className="text-[10px]">No tasks</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
