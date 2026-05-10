import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MOCK_ITINERARIES } from "@/mock/itineraries";
import { MOCK_TRIPS } from "@/mock/trips";
import { MapPin, Clock, DollarSign, Share2, Plane, Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TYPE_COLORS: Record<string, string> = {
  Transport: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Accommodation: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Sightseeing: "bg-green-500/20 text-green-400 border-green-500/30",
  Food: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Activity: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  Shopping: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

export function PublicSharePage() {
  const { id } = useParams<{ id: string }>();
  const trip = MOCK_TRIPS.find(t => t.id === id) || MOCK_TRIPS[0];
  const itinerary = MOCK_ITINERARIES[trip.id] || MOCK_ITINERARIES["trip-1"];

  const totalActivities = itinerary.days.reduce((sum, d) => sum + d.activities.length, 0);
  const totalCost = itinerary.days.reduce((sum, d) => sum + d.activities.reduce((s, a) => s + a.cost, 0), 0);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: trip.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Public topbar */}
      <header className="h-14 glass border-b border-border sticky top-0 z-10 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Plane className="w-5 h-5 text-primary" />
          <span className="font-bold text-white text-base tracking-tight">Traveloop</span>
        </div>
        <Link to="/signup" className="text-xs font-medium px-4 py-1.5 bg-primary text-white rounded-lg hover:bg-secondary transition-colors">
          Plan your own trip
        </Link>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="h-48 rounded-2xl overflow-hidden relative" style={{ background: trip.coverGradient }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <h1 className="text-3xl font-bold text-white">{trip.title}</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-white/80">
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{trip.destination}</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{trip.startDate} — {trip.endDate}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-4 px-2">
            <div className="text-center">
              <p className="text-xl font-bold text-white">{itinerary.days.length}</p>
              <p className="text-xs text-muted-foreground">Days</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-white">{totalActivities}</p>
              <p className="text-xs text-muted-foreground">Activities</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-white">${totalCost.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Est. Cost</p>
            </div>
            <div className="ml-auto">
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-white hover:border-primary/40 transition-colors"
                data-testid="button-share"
              >
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>
        </motion.div>

        {/* Itinerary */}
        <div className="space-y-6">
          {itinerary.days.map((day, dayIndex) => (
            <motion.div
              key={day.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dayIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary text-sm font-bold">
                  {dayIndex + 1}
                </div>
                <h2 className="text-base font-semibold text-white">{day.label}</h2>
              </div>
              <Card className="bg-card border-border">
                <CardContent className="pt-4 pb-4 space-y-3">
                  {day.activities.map((activity, aIndex) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      {aIndex < day.activities.length - 1 && (
                        <div className="flex flex-col items-center flex-shrink-0 mt-1">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                          <div className="w-px h-8 bg-border mt-1" />
                        </div>
                      )}
                      {aIndex === day.activities.length - 1 && (
                        <div className="flex flex-col items-center flex-shrink-0 mt-1">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0 pb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium text-white">{activity.title}</span>
                          <span className={`text-xs px-1.5 py-0.5 rounded border ${TYPE_COLORS[activity.type] || ""}`}>{activity.type}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5 flex-wrap">
                          {activity.time && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{activity.time}</span>}
                          {activity.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{activity.location}</span>}
                          {activity.cost > 0 && <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />${activity.cost}</span>}
                        </div>
                        {activity.notes && <p className="text-xs text-muted-foreground mt-0.5 italic">{activity.notes}</p>}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="bg-gradient-to-r from-primary/20 to-secondary/10 border-primary/30">
            <CardContent className="pt-6 pb-6 text-center">
              <Plane className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">Plan your own adventure</h3>
              <p className="text-sm text-muted-foreground mb-4">Build drag-and-drop itineraries, track budgets, and share trips with Traveloop.</p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-secondary transition-colors"
                data-testid="link-signup-cta"
              >
                Get started free <ArrowRight className="w-4 h-4" />
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
