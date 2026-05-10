import { useTrips } from "@/hooks/useTrips";
import { Map, Plus, Search, Calendar, DollarSign, LayoutGrid, LayoutList } from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { motion } from "framer-motion";

const STATUS_STYLES: Record<string, string> = {
  Upcoming: "text-primary border-primary/30 bg-primary/10",
  Past: "text-muted-foreground border-border bg-background/50",
  Draft: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
};

export function TripsPage() {
  const { trips } = useTrips();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filteredTrips = trips.filter(trip => {
    if (filter !== "All" && trip.status !== filter) return false;
    if (search && !trip.title.toLowerCase().includes(search.toLowerCase()) && !trip.destination.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">My Trips</h1>
          <p className="text-muted-foreground text-sm mt-0.5">{trips.length} missions logged</p>
        </div>
        <Link
          to="/trips/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-secondary text-white text-sm font-medium rounded-lg transition-colors glow-purple-sm flex-shrink-0"
          data-testid="link-new-trip"
        >
          <Plus className="w-4 h-4" /> New Trip
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
        <div className="flex gap-1 p-1 bg-card border border-border rounded-lg">
          {["All", "Upcoming", "Past", "Draft"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${filter === f ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-white"}`}
              data-testid={`filter-${f.toLowerCase()}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search trips..."
              className="pl-9 bg-card border-border text-white"
              value={search}
              onChange={e => setSearch(e.target.value)}
              data-testid="input-search-trips"
            />
          </div>
          <div className="flex gap-1 p-1 bg-card border border-border rounded-lg">
            <button onClick={() => setView("grid")} className={`p-1.5 rounded transition-colors ${view === "grid" ? "text-primary" : "text-muted-foreground hover:text-white"}`}>
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button onClick={() => setView("list")} className={`p-1.5 rounded transition-colors ${view === "list" ? "text-primary" : "text-muted-foreground hover:text-white"}`}>
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredTrips.map((trip, i) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="group relative rounded-xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-all hover:-translate-y-0.5 shadow-md hover:shadow-primary/10"
              data-testid={`trip-card-${trip.id}`}
            >
              <div className="h-36 w-full transition-opacity opacity-60 group-hover:opacity-80" style={{ background: trip.coverGradient }} />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-white leading-snug">{trip.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ml-2 ${STATUS_STYLES[trip.status] || ""}`}>
                    {trip.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Map className="w-3 h-3" />{trip.destination}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3"><Calendar className="w-3 h-3" />{trip.startDate} — {trip.endDate}</p>
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>${trip.spent.toLocaleString()} spent</span>
                    <span>${trip.budget.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-1">
                    <div
                      className={`h-1 rounded-full transition-all ${(trip.spent / trip.budget) > 0.9 ? "bg-destructive" : "bg-primary"}`}
                      style={{ width: `${Math.min(100, (trip.spent / trip.budget) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-3 border-t border-border">
                  <Link to={`/trips/${trip.id}/itinerary`} className="text-xs text-muted-foreground hover:text-primary transition-colors" data-testid={`link-itinerary-${trip.id}`}>Itinerary</Link>
                  <Link to={`/trips/${trip.id}/budget`} className="text-xs text-muted-foreground hover:text-primary transition-colors" data-testid={`link-budget-${trip.id}`}>Budget</Link>
                  <Link to={`/trips/${trip.id}/checklist`} className="text-xs text-muted-foreground hover:text-primary transition-colors" data-testid={`link-checklist-${trip.id}`}>Checklist</Link>
                  <Link to={`/trips/${trip.id}/notes`} className="text-xs text-muted-foreground hover:text-primary transition-colors" data-testid={`link-notes-${trip.id}`}>Notes</Link>
                  <Link to={`/share/${trip.id}`} className="text-xs text-muted-foreground hover:text-primary transition-colors ml-auto" data-testid={`link-share-${trip.id}`}>Share</Link>
                </div>
              </div>
            </motion.div>
          ))}
          {filteredTrips.length === 0 && (
            <div className="col-span-full py-16 text-center text-muted-foreground border border-dashed border-border rounded-xl">
              No trips found. <Link to="/trips/new" className="text-primary hover:underline">Create one?</Link>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredTrips.map((trip, i) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-all group"
              data-testid={`trip-row-${trip.id}`}
            >
              <div className="w-14 h-14 rounded-lg flex-shrink-0 opacity-70" style={{ background: trip.coverGradient }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white truncate">{trip.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${STATUS_STYLES[trip.status] || ""}`}>{trip.status}</span>
                </div>
                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Map className="w-3 h-3" />{trip.destination}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{trip.startDate}</span>
                  <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />${trip.budget.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link to={`/trips/${trip.id}/itinerary`} className="text-xs px-2.5 py-1 border border-border rounded-md text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors">Itinerary</Link>
                <Link to={`/trips/${trip.id}/budget`} className="text-xs px-2.5 py-1 border border-border rounded-md text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors">Budget</Link>
              </div>
            </motion.div>
          ))}
          {filteredTrips.length === 0 && (
            <div className="py-16 text-center text-muted-foreground border border-dashed border-border rounded-xl">
              No trips found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
