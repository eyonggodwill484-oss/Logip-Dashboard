import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import {
  User,
  Bell,
  Lock,
  Palette,
  Globe,
  CreditCard,
  Link,
  Trash2,
  ChevronRight,
  Check,
  Eye,
  EyeOff,
  Moon,
  Sun,
  Monitor,
  Shield,
  Mail,
  Smartphone,
} from "lucide-react";

const MEGAN = "https://images.unsplash.com/photo-1727463135262-24d04e1c562d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200";

type SettingsTab = "profile" | "notifications" | "security" | "appearance" | "billing" | "integrations";

const tabs: { key: SettingsTab; icon: React.ElementType; label: string }[] = [
  { key: "profile", icon: User, label: "Profile" },
  { key: "notifications", icon: Bell, label: "Notifications" },
  { key: "security", icon: Lock, label: "Security" },
  { key: "appearance", icon: Palette, label: "Appearance" },
  { key: "billing", icon: CreditCard, label: "Billing" },
  { key: "integrations", icon: Link, label: "Integrations" },
];

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <motion.button
      onClick={onToggle}
      className={`relative w-9 h-5 rounded-full transition-colors flex-shrink-0 ${on ? "bg-indigo-500" : "bg-gray-200"}`}
    >
      <motion.div
        animate={{ x: on ? 16 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"
      />
    </motion.button>
  );
}

function SaveToast({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-gray-900 text-white text-xs font-medium px-4 py-2.5 rounded-xl shadow-xl z-50"
        >
          <Check size={13} className="text-green-400" />
          Changes saved successfully!
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Profile Tab ─────────────────────────────────────────────────
function ProfileTab({ onSave }: { onSave: () => void }) {
  const [form, setForm] = useState({
    firstName: "Margaret",
    lastName: "Johnson",
    email: "margaret@logip.io",
    username: "@margaretj",
    bio: "Product designer & team lead. Passionate about clean UI and user-first design.",
    location: "San Francisco, CA",
    website: "https://margaretj.design",
    timezone: "Pacific Time (UTC-8)",
  });

  return (
    <div className="flex flex-col gap-5">
      {/* Avatar */}
      <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl">
        <div className="relative">
          <img src={MEGAN} alt="Avatar" className="w-16 h-16 rounded-2xl object-cover" />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center cursor-pointer">
            <User size={10} className="text-white" />
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">Profile Photo</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-2">PNG, JPG or GIF · Max 2MB</p>
          <div className="flex gap-2">
            <button className="text-xs text-indigo-500 font-medium hover:text-indigo-600 transition-colors">Upload new</button>
            <span className="text-gray-300">·</span>
            <button className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Remove</button>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "First Name", key: "firstName" },
          { label: "Last Name", key: "lastName" },
          { label: "Email Address", key: "email" },
          { label: "Username", key: "username" },
          { label: "Location", key: "location" },
          { label: "Website", key: "website" },
        ].map((field) => (
          <div key={field.key}>
            <label className="text-xs text-gray-500 block mb-1">{field.label}</label>
            <input
              value={form[field.key as keyof typeof form]}
              onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-300 transition-colors bg-white"
            />
          </div>
        ))}
      </div>

      <div>
        <label className="text-xs text-gray-500 block mb-1">Bio</label>
        <textarea
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          rows={3}
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-300 transition-colors bg-white resize-none"
        />
      </div>

      <div>
        <label className="text-xs text-gray-500 block mb-1">Timezone</label>
        <select
          value={form.timezone}
          onChange={(e) => setForm({ ...form, timezone: e.target.value })}
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-300 bg-white"
        >
          {["Pacific Time (UTC-8)", "Eastern Time (UTC-5)", "Central European Time (UTC+1)", "UTC"].map((tz) => (
            <option key={tz}>{tz}</option>
          ))}
        </select>
      </div>

      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onSave}
          className="px-5 py-2 rounded-xl text-sm font-medium text-white"
          style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
        >
          Save Changes
        </motion.button>
      </div>
    </div>
  );
}

// ── Notifications Tab ────────────────────────────────────────────
function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    emailDigest: true,
    projectUpdates: true,
    taskAssigned: true,
    taskDue: false,
    mentions: true,
    teamActivity: false,
    weeklyReport: true,
    pushNotifications: true,
    mobileAlerts: false,
    soundAlerts: true,
  });

  const toggle = (key: keyof typeof prefs) =>
    setPrefs((p) => ({ ...p, [key]: !p[key] }));

  const sections = [
    {
      title: "Email Notifications",
      icon: Mail,
      items: [
        { key: "emailDigest" as const, label: "Daily email digest", desc: "Get a summary of activity every morning" },
        { key: "projectUpdates" as const, label: "Project updates", desc: "When a project status changes" },
        { key: "taskAssigned" as const, label: "Task assigned to me", desc: "When someone assigns you a task" },
        { key: "taskDue" as const, label: "Task due reminders", desc: "24h before a task is due" },
        { key: "weeklyReport" as const, label: "Weekly report", desc: "Performance summary every Monday" },
      ],
    },
    {
      title: "In-App Notifications",
      icon: Bell,
      items: [
        { key: "mentions" as const, label: "Mentions", desc: "When someone @mentions you" },
        { key: "teamActivity" as const, label: "Team activity", desc: "Comments, uploads, and status changes" },
        { key: "soundAlerts" as const, label: "Sound alerts", desc: "Play a sound for new notifications" },
      ],
    },
    {
      title: "Mobile",
      icon: Smartphone,
      items: [
        { key: "pushNotifications" as const, label: "Push notifications", desc: "Receive push on your mobile device" },
        { key: "mobileAlerts" as const, label: "Urgent alerts only", desc: "Only critical notifications on mobile" },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {sections.map((section) => (
        <div key={section.title} className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <section.icon size={14} className="text-gray-500" />
            <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide">{section.title}</h3>
          </div>
          <div className="flex flex-col gap-3">
            {section.items.map((item, i) => (
              <div key={item.key}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-800">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                  <Toggle on={prefs[item.key]} onToggle={() => toggle(item.key)} />
                </div>
                {i < section.items.length - 1 && <div className="border-b border-gray-100 mt-3" />}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Security Tab ─────────────────────────────────────────────────
function SecurityTab({ onSave }: { onSave: () => void }) {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [twoFA, setTwoFA] = useState(true);
  const [loginAlerts, setLoginAlerts] = useState(true);

  const sessions = [
    { device: "MacBook Pro", location: "San Francisco, CA", time: "Active now", current: true },
    { device: "iPhone 14 Pro", location: "San Francisco, CA", time: "2 hours ago", current: false },
    { device: "Chrome · Windows", location: "New York, NY", time: "3 days ago", current: false },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Password */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
          <Lock size={13} className="text-gray-500" /> Change Password
        </h3>
        <div className="flex flex-col gap-3">
          {[
            { label: "Current Password", show: showCurrent, toggle: () => setShowCurrent(!showCurrent) },
            { label: "New Password", show: showNew, toggle: () => setShowNew(!showNew) },
          ].map((field) => (
            <div key={field.label}>
              <label className="text-xs text-gray-500 block mb-1">{field.label}</label>
              <div className="relative">
                <input
                  type={field.show ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-300 bg-white pr-10"
                />
                <button
                  onClick={field.toggle}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {field.show ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
          ))}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onSave}
            className="self-start px-5 py-2 rounded-xl text-sm font-medium text-white"
            style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
          >
            Update Password
          </motion.button>
        </div>
      </div>

      {/* 2FA */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
          <Shield size={13} className="text-gray-500" /> Security Options
        </h3>
        <div className="flex flex-col gap-3">
          {[
            { label: "Two-factor authentication", desc: "Add an extra layer of security to your account", on: twoFA, toggle: () => setTwoFA(!twoFA) },
            { label: "Login alerts", desc: "Get notified when a new device signs in", on: loginAlerts, toggle: () => setLoginAlerts(!loginAlerts) },
          ].map((item, i) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-800">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
                <Toggle on={item.on} onToggle={item.toggle} />
              </div>
              {i === 0 && <div className="border-b border-gray-100 mt-3" />}
            </div>
          ))}
        </div>
      </div>

      {/* Active Sessions */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">Active Sessions</h3>
        <div className="flex flex-col gap-3">
          {sessions.map((session, i) => (
            <div key={i}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-gray-800">{session.device}</p>
                    {session.current && (
                      <span className="text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full font-medium">Current</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400">{session.location} · {session.time}</p>
                </div>
                {!session.current && (
                  <button className="text-xs text-red-500 hover:text-red-600 font-medium transition-colors">Revoke</button>
                )}
              </div>
              {i < sessions.length - 1 && <div className="border-b border-gray-100 mt-3" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Appearance Tab ───────────────────────────────────────────────
function AppearanceTab() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [accent, setAccent] = useState("#6366F1");
  const [fontSize, setFontSize] = useState("Medium");
  const [density, setDensity] = useState("Comfortable");
  const [language, setLanguage] = useState("English");

  const accents = ["#6366F1", "#F97316", "#22C55E", "#F472B6", "#14B8A6", "#EAB308"];

  return (
    <div className="flex flex-col gap-5">
      {/* Theme */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
          <Palette size={13} className="text-gray-500" /> Theme
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {([
            { key: "light" as const, icon: Sun, label: "Light" },
            { key: "dark" as const, icon: Moon, label: "Dark" },
            { key: "system" as const, icon: Monitor, label: "System" },
          ] as const).map((t) => (
            <motion.button
              key={t.key}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setTheme(t.key)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                theme === t.key
                  ? "border-indigo-400 bg-indigo-50"
                  : "border-gray-100 bg-white hover:border-gray-200"
              }`}
            >
              <t.icon size={18} className={theme === t.key ? "text-indigo-500" : "text-gray-400"} />
              <span className={`text-xs font-medium ${theme === t.key ? "text-indigo-600" : "text-gray-600"}`}>
                {t.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Accent Color */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">Accent Color</h3>
        <div className="flex items-center gap-2">
          {accents.map((color) => (
            <motion.button
              key={color}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setAccent(color)}
              className="relative w-8 h-8 rounded-full border-2 border-white shadow-sm transition-transform"
              style={{ backgroundColor: color, boxShadow: accent === color ? `0 0 0 2px ${color}` : undefined }}
            >
              {accent === color && (
                <Check size={12} className="absolute inset-0 m-auto text-white" />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Font Size & Density */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">Display</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Font Size</label>
            <select
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-300 bg-white"
            >
              {["Small", "Medium", "Large"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Density</label>
            <select
              value={density}
              onChange={(e) => setDensity(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-300 bg-white"
            >
              {["Compact", "Comfortable", "Spacious"].map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Language */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
          <Globe size={13} className="text-gray-500" /> Language & Region
        </h3>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-300 bg-white"
        >
          {["English", "French", "German", "Spanish", "Japanese", "Arabic"].map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

// ── Billing Tab ──────────────────────────────────────────────────
function BillingTab({ onSave }: { onSave: () => void }) {
  const [plan, setPlan] = useState<"free" | "pro" | "team">("free");

  const plans = [
    {
      key: "free" as const,
      name: "Free",
      price: "$0",
      period: "/month",
      features: ["Up to 3 projects", "5 team members", "Basic analytics", "2GB storage"],
      color: "#9CA3AF",
    },
    {
      key: "pro" as const,
      name: "Pro",
      price: "$12",
      period: "/month",
      features: ["Unlimited projects", "15 team members", "Advanced analytics", "20GB storage", "Priority support"],
      color: "#6366F1",
      popular: true,
    },
    {
      key: "team" as const,
      name: "Team",
      price: "$29",
      period: "/month",
      features: ["Unlimited everything", "Unlimited members", "Custom analytics", "100GB storage", "24/7 support", "SSO"],
      color: "#F97316",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Plans */}
      <div className="grid grid-cols-3 gap-3">
        {plans.map((p) => (
          <motion.div
            key={p.key}
            whileHover={{ y: -3 }}
            onClick={() => setPlan(p.key)}
            className={`relative rounded-2xl p-4 cursor-pointer border-2 transition-all ${
              plan === p.key ? "border-indigo-400 bg-indigo-50/50" : "border-gray-100 bg-gray-50"
            }`}
          >
            {p.popular && (
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[9px] font-semibold text-white bg-indigo-500 px-2 py-0.5 rounded-full">
                Popular
              </div>
            )}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold" style={{ color: p.color }}>{p.name}</span>
              {plan === p.key && <Check size={14} className="text-indigo-500" />}
            </div>
            <div className="mb-3">
              <span className="text-xl font-semibold text-gray-900">{p.price}</span>
              <span className="text-xs text-gray-400">{p.period}</span>
            </div>
            <ul className="flex flex-col gap-1.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-1.5 text-xs text-gray-600">
                  <Check size={10} className="text-green-500 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {plan !== "free" && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onSave}
          className="self-start px-6 py-2.5 rounded-xl text-sm font-medium text-white"
          style={{ background: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" }}
        >
          Upgrade to {plans.find((p) => p.key === plan)?.name}
        </motion.button>
      )}

      {/* Payment info */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
          <CreditCard size={13} className="text-gray-500" /> Payment Method
        </h3>
        <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-6 rounded bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center">
              <span className="text-[8px] font-bold text-white">VISA</span>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-800">•••• •••• •••• 4242</p>
              <p className="text-[10px] text-gray-400">Expires 12/2026</p>
            </div>
          </div>
          <button className="text-xs text-indigo-500 font-medium hover:text-indigo-600">Update</button>
        </div>
      </div>

      {/* Danger zone */}
      <div className="bg-red-50 rounded-2xl p-4 border border-red-100">
        <h3 className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-2 flex items-center gap-2">
          <Trash2 size={12} /> Danger Zone
        </h3>
        <p className="text-xs text-gray-500 mb-3">Deleting your account will remove all data permanently.</p>
        <button className="text-xs text-red-500 border border-red-200 rounded-lg px-3 py-1.5 hover:bg-red-100 transition-colors font-medium">
          Delete Account
        </button>
      </div>
    </div>
  );
}

// ── Integrations Tab ─────────────────────────────────────────────
function IntegrationsTab({ onSave }: { onSave: () => void }) {
  const [connected, setConnected] = useState<Record<string, boolean>>({
    github: true,
    slack: true,
    figma: false,
    notion: false,
    google: true,
    jira: false,
  });

  const integrations = [
    { key: "github", name: "GitHub", desc: "Sync repositories and pull requests", color: "#1F2937", emoji: "🐙" },
    { key: "slack", name: "Slack", desc: "Get task notifications in Slack channels", color: "#4A154B", emoji: "💬" },
    { key: "figma", name: "Figma", desc: "Embed design files directly in tasks", color: "#F24E1E", emoji: "🎨" },
    { key: "notion", name: "Notion", desc: "Connect your Notion workspace", color: "#000000", emoji: "📝" },
    { key: "google", name: "Google Drive", desc: "Attach Google Docs and Sheets", color: "#4285F4", emoji: "📁" },
    { key: "jira", name: "Jira", desc: "Sync issues and sprints from Jira", color: "#0052CC", emoji: "🔵" },
  ];

  return (
    <div className="flex flex-col gap-3">
      {integrations.map((integration) => (
        <motion.div
          key={integration.key}
          whileHover={{ backgroundColor: "#FAFAFA" }}
          className="flex items-center justify-between bg-gray-50 rounded-2xl p-4 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ backgroundColor: `${integration.color}15` }}
            >
              {integration.emoji}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{integration.name}</p>
              <p className="text-xs text-gray-400">{integration.desc}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {connected[integration.key] && (
              <span className="text-[10px] text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-medium">Connected</span>
            )}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setConnected((prev) => ({ ...prev, [integration.key]: !prev[integration.key] }));
                onSave();
              }}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                connected[integration.key]
                  ? "text-red-500 bg-red-50 hover:bg-red-100"
                  : "text-indigo-600 bg-indigo-50 hover:bg-indigo-100"
              }`}
            >
              {connected[integration.key] ? "Disconnect" : "Connect"}
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────────────
export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [showToast, setShowToast] = useState(false);

  const triggerSave = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "profile": return <ProfileTab onSave={triggerSave} />;
      case "notifications": return <NotificationsTab />;
      case "security": return <SecurityTab onSave={triggerSave} />;
      case "appearance": return <AppearanceTab />;
      case "billing": return <BillingTab onSave={triggerSave} />;
      case "integrations": return <IntegrationsTab onSave={triggerSave} />;
    }
  };

  return (
    <div className="flex h-full overflow-hidden relative">
      {/* Side nav */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-44 flex-shrink-0 border-r border-gray-100 py-6 px-3 flex flex-col gap-1"
      >
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-2">Settings</p>
        {tabs.map((tab) => (
          <motion.button
            key={tab.key}
            whileHover={{ x: 2 }}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all ${
              activeTab === tab.key
                ? "bg-indigo-50 text-indigo-600 font-medium"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            <tab.icon size={14} className={activeTab === tab.key ? "text-indigo-500" : "text-gray-400"} />
            {tab.label}
            {activeTab === tab.key && (
              <ChevronRight size={12} className="ml-auto text-indigo-400" />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="px-7 pt-7 pb-2 border-b border-gray-100 flex-shrink-0"
        >
          <h1 className="text-2xl font-semibold text-gray-900">
            {tabs.find((t) => t.key === activeTab)?.label}
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Manage your {tabs.find((t) => t.key === activeTab)?.label.toLowerCase()} preferences
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="px-7 py-5"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      <SaveToast visible={showToast} />
    </div>
  );
}
