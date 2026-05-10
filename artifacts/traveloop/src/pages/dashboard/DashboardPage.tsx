import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Map, Plane, DollarSign, Calendar, Plus, ArrowRight, Globe, TrendingUp, Sparkles, Clock3, Activity, MapPinned } from "lucide-react";
import { useTrips } from "@/hooks/useTrips";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SPEND_DATA = [
  { month: "Jun", spend: 0 },
  { month: "Jul", spend: 800 },
  { month: "Aug", spend: 0 },
  { month: "Sep", spend: 3450 },
  { month: "Oct", spend: 1200 },
  { month: "Nov", spend: 0 },
];

const STATUS_STYLES: Record<string, string> = {
  Upcoming: "text-primary border-primary/30 bg-primary/10",
  Past: "text-muted-foreground border-border bg-background/50",
  Draft: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
};

export function DashboardPage() {
  const { trips } = useTrips();
  const { user } = useAuth();
  const totalBudget = trips.reduce((acc, t) => acc + t.budget, 0);
  const totalSpent = trips.reduce((acc, t) => acc + t.spent, 0);
  const upcomingTrips = trips.filter(t => t.status === "Upcoming");

  const stats = [
    { label: "Total Trips", value: trips.length, icon: Plane, color: "text-primary", sub: `${upcomingTrips.length} upcoming` },
    { label: "Countries", value: new Set(trips.map(t => t.destination.split(",")[1]?.trim() || t.destination)).size, icon: Globe, color: "text-blue-400", sub: "visited" },
    { label: "Total Budget", value: `$${totalBudget.toLocaleString()}`, icon: DollarSign, color: "text-green-400", sub: "allocated" },
    { label: "Total Spent", value: `$${totalSpent.toLocaleString()}`, icon: TrendingUp, color: "text-orange-400", sub: `${totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0}% of budget` },
  ];
  const recentActivity = [
    { title: "TeamLab Planets booked", meta: "Tokyo trip · 2h ago" },
    { title: "Added budget revision", meta: "Paris trip · 4h ago" },
    { title: "Shared itinerary published", meta: "Community · 8h ago" },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Welcome back, {user?.name?.split(" ")[0] || "Traveler"}
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">Here's your travel command center.</p>
        </div>
        <Link
          to="/trips/new"
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-secondary text-white text-sm font-medium rounded-lg transition-colors"
          data-testid="link-new-trip-dashboard"
        >
          <Plus className="w-4 h-4" /> New Trip
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card className="bg-card border-border hover:border-primary/30 transition-colors">
              <CardHeader className="flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-medium text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.sub}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Spending chart */}
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Spending Overview</CardTitle>
            <p className="text-xs text-muted-foreground">Monthly travel spend (last 6 months)</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={SPEND_DATA}>
                <defs>
                  <linearGradient id="dashSpendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#22252E" />
                <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#111318", border: "1px solid #22252E", borderRadius: 8, color: "#F8FAFC" }} />
                <Area type="monotone" dataKey="spend" stroke="#8B5CF6" strokeWidth={2} fill="url(#dashSpendGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card className="bg-card border-border overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { label: "Plan a new trip", to: "/trips/new", icon: Plus },
              { label: "View my trips", to: "/trips", icon: Map },
              { label: "Browse community", to: "/community", icon: Globe },
              { label: "View profile", to: "/profile", icon: Calendar },
            ].map(action => (
              <Link
                key={action.to}
                to={action.to}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all group"
                data-testid={`quick-action-${action.label.replace(/\s+/g, "-").toLowerCase()}`}
              >
                <action.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-sm text-muted-foreground group-hover:text-white transition-colors">{action.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              AI Briefing
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-3">
              <p className="text-sm text-white font-medium">You’re 18% under budget on upcoming trips.</p>
              <p className="text-xs text-muted-foreground mt-1">Consider upgrading Tokyo accommodation or adding one premium dining slot.</p>
            </div>
            <div className="rounded-xl border border-border bg-background/40 p-3">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Suggested next step</p>
              <p className="text-sm text-white">Build the day 2 itinerary for Tokyo.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentActivity.map((item, index) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-background/30">
                <div className="w-8 h-8 rounded-full bg-primary/15 text-primary flex items-center justify-center">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-white font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.meta}</p>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Next Departure</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-background/40 p-3">
              <p className="text-sm font-medium text-white">{trips[0]?.title}</p>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><Clock3 className="w-3 h-3" /> In 12 days</p>
            </div>
            <div className="rounded-xl border border-border bg-background/40 p-3">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Destination preview</p>
              <p className="text-sm text-white">{trips[0]?.destination}</p>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><MapPinned className="w-3 h-3" /> Priority: high signal</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent trips */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white">Recent Trips</h2>
          <Link to="/trips" className="text-xs text-primary hover:text-white transition-colors flex items-center gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trips.slice(0, 3).map((trip, i) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="group rounded-xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-all hover:-translate-y-0.5"
              data-testid={`dashboard-trip-${trip.id}`}
            >
              <div className="h-28 w-full opacity-55 group-hover:opacity-70 transition-opacity" style={{ background: trip.coverGradient }} />
              <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-white text-sm leading-snug">{trip.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ml-2 ${STATUS_STYLES[trip.status] || ""}`}>
                    {trip.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3"><Map className="w-3 h-3" />{trip.destination}</p>
                <div className="w-full bg-background rounded-full h-1 mb-1.5">
                  <div className="bg-primary h-1 rounded-full" style={{ width: `${Math.min(100, trip.budget > 0 ? (trip.spent / trip.budget) * 100 : 0)}%` }} />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>${trip.spent.toLocaleString()} spent</span>
                  <span>${trip.budget.toLocaleString()}</span>
                </div>
                <div className="flex gap-3 mt-3 pt-3 border-t border-border">
                  <Link to={`/trips/${trip.id}/itinerary`} className="text-xs text-muted-foreground hover:text-primary transition-colors">Itinerary</Link>
                  <Link to={`/trips/${trip.id}/budget`} className="text-xs text-muted-foreground hover:text-primary transition-colors">Budget</Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
