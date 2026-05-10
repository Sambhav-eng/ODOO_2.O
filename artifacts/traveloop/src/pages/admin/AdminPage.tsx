import { motion } from "framer-motion";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Users, Map, DollarSign, TrendingUp, Activity, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MOCK_USER_GROWTH = [
  { month: "Jan", users: 120 }, { month: "Feb", users: 245 }, { month: "Mar", users: 390 },
  { month: "Apr", users: 520 }, { month: "May", users: 710 }, { month: "Jun", users: 980 },
  { month: "Jul", users: 1240 }, { month: "Aug", users: 1580 }, { month: "Sep", users: 1820 },
  { month: "Oct", users: 2150 }, { month: "Nov", users: 2490 }, { month: "Dec", users: 2890 },
];

const MOCK_TRIP_ACTIVITY = [
  { week: "W1", trips: 32 }, { week: "W2", trips: 58 }, { week: "W3", trips: 44 },
  { week: "W4", trips: 71 }, { week: "W5", trips: 89 }, { week: "W6", trips: 62 },
  { week: "W7", trips: 103 }, { week: "W8", trips: 118 },
];

const ACTIVITY_LOG = [
  { id: 1, user: "alex@traveloop.app", action: "Created trip — Neon Nights in Tokyo", time: "2 mins ago" },
  { id: 2, user: "priya@example.com", action: "Shared itinerary — Rajasthan Royal", time: "14 mins ago" },
  { id: 3, user: "marco@example.com", action: "Signed up", time: "1 hr ago" },
  { id: 4, user: "yuki@example.com", action: "Added 4 expenses to Paris trip", time: "2 hrs ago" },
  { id: 5, user: "james@example.com", action: "Completed packing checklist", time: "3 hrs ago" },
  { id: 6, user: "sia@example.com", action: "Liked 3 community posts", time: "5 hrs ago" },
  { id: 7, user: "admin@traveloop.app", action: "System: database backup completed", time: "6 hrs ago" },
];

export function AdminPage() {
  const stats = [
    { label: "Total Users", value: "2,890", delta: "+12.4%", icon: Users, color: "text-primary" },
    { label: "Active Trips", value: "847", delta: "+8.1%", icon: Map, color: "text-blue-400" },
    { label: "Monthly Revenue", value: "$14,200", delta: "+21.3%", icon: DollarSign, color: "text-green-400" },
    { label: "Avg. Session", value: "8m 42s", delta: "+3.2%", icon: Activity, color: "text-orange-400" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Shield className="w-5 h-5 text-primary" />
        <h1 className="text-2xl font-bold text-white tracking-tight">Admin Analytics</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card className="bg-card border-border">
              <CardHeader className="flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-green-400 mt-0.5 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> {stat.delta} this month
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">User Growth (2024)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MOCK_USER_GROWTH}>
                <CartesianGrid strokeDasharray="3 3" stroke="#22252E" />
                <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#111318", border: "1px solid #22252E", borderRadius: 8, color: "#F8FAFC" }} />
                <Line type="monotone" dataKey="users" stroke="#8B5CF6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Trip Creation Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={MOCK_TRIP_ACTIVITY}>
                <CartesianGrid strokeDasharray="3 3" stroke="#22252E" />
                <XAxis dataKey="week" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#111318", border: "1px solid #22252E", borderRadius: 8, color: "#F8FAFC" }} />
                <Bar dataKey="trips" fill="#8B5CF6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-white">Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-0">
            {ACTIVITY_LOG.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between py-2.5 border-b border-border last:border-0"
                data-testid={`log-entry-${entry.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white">{entry.action}</p>
                    <p className="text-xs text-muted-foreground">{entry.user}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0">{entry.time}</span>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
