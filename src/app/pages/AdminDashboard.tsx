import { motion } from "motion/react";
import {
  Crown,
  Users,
  Download,
  FileEdit,
  Link2,
  TrendingUp,
  Shield,
  Settings,
  Bell,
  Activity,
} from "lucide-react";
import { useState } from "react";

const mockStats = {
  totalUsers: 28542,
  activeNow: 1247,
  totalDownloads: 145820,
  weeklyGrowth: 12.5,
};

const recentActivity = [
  { action: "Link updated", item: "OoT Multiplayer Patch v1.8.0", time: "2 hours ago" },
  { action: "Guide edited", item: "Wind Waker Installation Guide", time: "5 hours ago" },
  { action: "Announcement posted", item: "Server Maintenance Schedule", time: "1 day ago" },
  { action: "New moderator", item: "User @heroofhyrule added", time: "2 days ago" },
];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full mx-4"
        >
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-900/30 p-8 shadow-2xl">
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <Crown className="w-16 h-16 text-amber-400" />
                <div className="absolute inset-0 blur-xl bg-amber-400/30" />
              </div>
            </div>

            <h2 className="text-3xl font-serif text-amber-50 text-center mb-2">Admin Access</h2>
            <p className="text-amber-100/60 text-center mb-8">
              Authentication required via Discord OAuth
            </p>

            <div className="space-y-4">
              <button
                onClick={() => setIsAuthenticated(true)}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Shield className="w-5 h-5" />
                Sign in with Discord
              </button>

              <div className="bg-slate-950/50 rounded-lg p-4 border border-amber-900/20">
                <p className="text-amber-100/60 text-sm">
                  <strong className="text-amber-400">Required role:</strong> Admin or Moderator
                </p>
                <p className="text-amber-100/40 text-xs mt-2">
                  Only users with specific Discord server roles can access this dashboard.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-amber-900/20 via-amber-800/20 to-amber-900/20 border-b border-amber-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8 text-amber-400" />
              <div>
                <h1 className="text-3xl font-serif text-amber-50">Admin Dashboard</h1>
                <p className="text-amber-100/60">Manage your community hub</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 rounded-lg bg-slate-800/50 border border-amber-900/30 text-amber-100 hover:bg-slate-800 transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg bg-slate-800/50 border border-amber-900/30 text-amber-100 hover:bg-slate-800 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6 mb-8">
          {[
            { id: "overview", label: "Overview", icon: Activity },
            { id: "content", label: "Content", icon: FileEdit },
            { id: "links", label: "Links", icon: Link2 },
            { id: "users", label: "Users", icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === tab.id
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : "text-amber-100/60 hover:text-amber-100 hover:bg-slate-800/50"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                label="Total Users"
                value={mockStats.totalUsers.toLocaleString()}
                icon={Users}
                color="emerald"
              />
              <StatCard
                label="Active Now"
                value={mockStats.activeNow.toLocaleString()}
                icon={Activity}
                color="cyan"
              />
              <StatCard
                label="Downloads"
                value={mockStats.totalDownloads.toLocaleString()}
                icon={Download}
                color="purple"
              />
              <StatCard
                label="Weekly Growth"
                value={`+${mockStats.weeklyGrowth}%`}
                icon={TrendingUp}
                color="amber"
              />
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-900/20 p-6">
              <h3 className="text-xl font-serif text-amber-50 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-amber-400" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {recentActivity.map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30 border border-amber-900/10"
                  >
                    <div>
                      <p className="text-amber-50 text-sm font-medium">{activity.action}</p>
                      <p className="text-amber-100/60 text-xs">{activity.item}</p>
                    </div>
                    <span className="text-amber-100/40 text-xs">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "content" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-900/20 p-6">
              <h3 className="text-xl font-serif text-amber-50 mb-4">Edit Game Guides</h3>
              <div className="space-y-3">
                {["Ocarina of Time", "Majora's Mask", "Wind Waker", "Twilight Princess"].map(
                  (game, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-lg bg-slate-800/30 border border-amber-900/10 hover:bg-slate-800/50 transition-colors"
                    >
                      <span className="text-amber-50">{game}</span>
                      <button className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-lg border border-amber-500/30 hover:bg-amber-500/30 transition-colors">
                        Edit Guide
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-900/20 p-6">
              <h3 className="text-xl font-serif text-amber-50 mb-4">Post Announcement</h3>
              <textarea
                className="w-full bg-slate-950/50 border border-amber-900/20 rounded-lg p-4 text-amber-100 placeholder-amber-100/40 focus:outline-none focus:border-amber-500/50 resize-none"
                rows={4}
                placeholder="Write your announcement here..."
              />
              <button className="mt-4 px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-semibold transition-colors">
                Publish Announcement
              </button>
            </div>
          </motion.div>
        )}

        {activeTab === "links" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-900/20 p-6">
              <h3 className="text-xl font-serif text-amber-50 mb-4">Manage Download Links</h3>
              <div className="space-y-4">
                {[
                  { name: "OoT Emulator", url: "https://example.com/oot-emu.zip" },
                  { name: "MM Multiplayer Patch", url: "https://example.com/mm-patch.zip" },
                  { name: "WW HD Textures", url: "https://example.com/ww-hd.zip" },
                ].map((link, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-lg bg-slate-800/30 border border-amber-900/10"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-amber-50 font-medium">{link.name}</span>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded border border-amber-500/30 hover:bg-amber-500/30 transition-colors text-sm">
                          Edit
                        </button>
                        <button className="px-3 py-1 bg-red-500/20 text-red-400 rounded border border-red-500/30 hover:bg-red-500/30 transition-colors text-sm">
                          Remove
                        </button>
                      </div>
                    </div>
                    <input
                      type="text"
                      value={link.url}
                      readOnly
                      className="w-full bg-slate-950/50 border border-amber-900/10 rounded px-3 py-2 text-amber-100/60 text-sm"
                    />
                  </div>
                ))}

                <button className="w-full py-3 bg-emerald-500/20 text-emerald-400 rounded-lg border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors font-semibold">
                  + Add New Link
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "users" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-900/20 p-6">
              <h3 className="text-xl font-serif text-amber-50 mb-4">Role Management</h3>
              <p className="text-amber-100/60 mb-6">
                Manage moderators and contributors with Discord server roles
              </p>

              <div className="space-y-3">
                {[
                  { name: "@heroofhyrule", role: "Admin", since: "Jan 2024" },
                  { name: "@zeldafan", role: "Moderator", since: "Mar 2024" },
                  { name: "@linkmaster", role: "Contributor", since: "Apr 2024" },
                ].map((user, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-lg bg-slate-800/30 border border-amber-900/10"
                  >
                    <div>
                      <p className="text-amber-50 font-medium">{user.name}</p>
                      <p className="text-amber-100/60 text-sm">
                        {user.role} • Since {user.since}
                      </p>
                    </div>
                    <button className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-lg border border-amber-500/30 hover:bg-amber-500/30 transition-colors text-sm">
                      Manage Roles
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  icon: any;
  color: string;
}) {
  const colorClasses: Record<string, string> = {
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
    purple: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    amber: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-900/20 p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-amber-100/60 text-sm">{label}</span>
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <p className="text-3xl font-bold text-amber-50">{value}</p>
    </div>
  );
}
