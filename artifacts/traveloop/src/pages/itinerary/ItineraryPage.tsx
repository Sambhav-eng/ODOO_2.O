import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { MOCK_ITINERARIES, AI_SUGGESTIONS, Activity, Day } from "@/mock/itineraries";
import { MOCK_TRIPS } from "@/mock/trips";
import { GripVertical, Plus, Clock, MapPin, DollarSign, Lightbulb, Sparkles, ChevronDown, ChevronUp, Trash2, WandSparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TYPE_COLORS: Record<string, string> = {
  Transport: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Accommodation: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Sightseeing: "bg-green-500/20 text-green-400 border-green-500/30",
  Food: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Activity: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  Shopping: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

function SortableActivity({ activity, onRemove }: { activity: Activity; onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: activity.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={`flex items-start gap-3 p-3 rounded-lg border border-border bg-background/50 hover:border-primary/30 transition-colors group ${isDragging ? "shadow-lg shadow-primary/20 scale-[1.01]" : ""}`}
    >
      <button {...attributes} {...listeners} className="mt-1 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-white transition-colors">
        <GripVertical className="w-4 h-4" />
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="font-medium text-sm text-white">{activity.title}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full border ${TYPE_COLORS[activity.type] || "bg-muted text-muted-foreground border-border"}`}>
            {activity.type}
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
          {activity.time && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{activity.time}</span>}
          {activity.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{activity.location}</span>}
          {activity.cost > 0 && <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />${activity.cost}</span>}
        </div>
        {activity.notes && <p className="text-xs text-muted-foreground mt-1 italic">{activity.notes}</p>}
      </div>
      <button onClick={onRemove} className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive">
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}

function DayCard({ day, onReorder, onRemoveActivity }: {
  day: Day;
  onReorder: (activeId: string, overId: string) => void;
  onRemoveActivity: (activityId: string) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onReorder(active.id as string, over.id as string);
    }
  };

  const dayTotal = day.activities.reduce((sum, a) => sum + a.cost, 0);

  return (
    <Card className="bg-card border-border overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base text-white">{day.label}</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">{day.activities.length} activities · ${dayTotal} est.</p>
          </div>
          <button onClick={() => setCollapsed(c => !c)} className="text-muted-foreground hover:text-white transition-colors hover:bg-white/5 rounded-md p-1">
            {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
        </div>
      </CardHeader>
      <AnimatePresence>
        {!collapsed && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
            <CardContent className="space-y-2">
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={day.activities.map(a => a.id)} strategy={verticalListSortingStrategy}>
                  {day.activities.map(activity => (
                    <SortableActivity
                      key={activity.id}
                      activity={activity}
                      onRemove={() => onRemoveActivity(activity.id)}
                    />
                  ))}
                </SortableContext>
              </DndContext>
              {day.activities.length === 0 && (
                <div className="py-6 text-center text-sm text-muted-foreground border border-dashed border-border rounded-lg">
                  No activities yet — add one below
                </div>
              )}
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export function ItineraryPage() {
  const { id } = useParams<{ id: string }>();
  const trip = MOCK_TRIPS.find(t => t.id === id);
  const initialItinerary = MOCK_ITINERARIES[id || ""] || { days: [] };
  const [days, setDays] = useState<Day[]>(initialItinerary.days);
  const [newActivityTitle, setNewActivityTitle] = useState("");
  const [selectedDay, setSelectedDay] = useState<string>(days[0]?.id || "");
  const [showSuggestions, setShowSuggestions] = useState(true);

  const handleReorderInDay = (dayId: string, activeId: string, overId: string) => {
    setDays(prev => prev.map(day => {
      if (day.id !== dayId) return day;
      const oldIndex = day.activities.findIndex(a => a.id === activeId);
      const newIndex = day.activities.findIndex(a => a.id === overId);
      return { ...day, activities: arrayMove(day.activities, oldIndex, newIndex) };
    }));
  };

  const handleRemoveActivity = (dayId: string, activityId: string) => {
    setDays(prev => prev.map(day => {
      if (day.id !== dayId) return day;
      return { ...day, activities: day.activities.filter(a => a.id !== activityId) };
    }));
  };

  const handleAddActivity = () => {
    if (!newActivityTitle.trim() || !selectedDay) return;
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      title: newActivityTitle.trim(),
      time: "",
      duration: 60,
      type: "Activity",
      location: "",
      cost: 0,
      notes: "",
    };
    setDays(prev => prev.map(day => {
      if (day.id !== selectedDay) return day;
      return { ...day, activities: [...day.activities, newActivity] };
    }));
    setNewActivityTitle("");
  };

  const handleAddSuggestion = (suggestion: typeof AI_SUGGESTIONS[0]) => {
    if (!selectedDay) return;
    const newActivity: Activity = {
      id: `act-ai-${suggestion.id}-${Date.now()}`,
      title: suggestion.title,
      time: "",
      duration: 120,
      type: suggestion.type,
      location: trip?.destination || "",
      cost: suggestion.cost,
      notes: suggestion.reason,
    };
    setDays(prev => prev.map(day => {
      if (day.id !== selectedDay) return day;
      return { ...day, activities: [...day.activities, newActivity] };
    }));
  };

  if (!trip) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Trip not found</p>
      </div>
    );
  }

  const totalCost = days.reduce((sum, day) => sum + day.activities.reduce((s, a) => s + a.cost, 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">{trip.title}</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Futuristic cockpit · {days.length} days · ${totalCost} estimated</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground px-3 py-1.5 border border-border rounded-md bg-card/80 backdrop-blur-md">
            Drag activities to reorder
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main itinerary */}
        <div className="lg:col-span-2 space-y-4">
          {days.map(day => (
            <DayCard
              key={day.id}
              day={day}
              onReorder={(activeId, overId) => handleReorderInDay(day.id, activeId, overId)}
              onRemoveActivity={(actId) => handleRemoveActivity(day.id, actId)}
            />
          ))}

          {days.length === 0 && (
            <div className="py-16 text-center border border-dashed border-border rounded-xl text-muted-foreground">
              No itinerary days yet
            </div>
          )}

          {/* Add activity */}
          <Card className="bg-card border-border">
            <CardContent className="pt-4 pb-4">
              <p className="text-sm font-medium text-white mb-3">Add Activity</p>
              <div className="flex gap-2">
                <select
                  value={selectedDay}
                  onChange={e => setSelectedDay(e.target.value)}
                  className="bg-background border border-border text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {days.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
                </select>
                <Input
                  placeholder="Activity name..."
                  value={newActivityTitle}
                  onChange={e => setNewActivityTitle(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleAddActivity()}
                  className="flex-1 bg-background border-border text-white"
                />
                <Button onClick={handleAddActivity} className="bg-primary hover:bg-secondary text-white" data-testid="button-add-activity">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Suggestions Panel */}
        <div className="space-y-4">
          <Card className="bg-card border-border border-primary/20 overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2 text-white">
                  <Sparkles className="w-4 h-4 text-primary" />
                  AI Suggestions
                </CardTitle>
                <button onClick={() => setShowSuggestions(s => !s)} className="text-muted-foreground hover:text-white transition-colors">
                  {showSuggestions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-muted-foreground">Based on {trip.destination} and your style</p>
            </CardHeader>
            <AnimatePresence>
              {showSuggestions && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.2 }}>
                  <CardContent className="space-y-2 pb-4">
                    {AI_SUGGESTIONS.map(s => (
                      <motion.div key={s.id} whileHover={{ y: -2 }} className="p-3 rounded-lg border border-border bg-background/30 hover:border-primary/40 transition-colors group">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">{s.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{s.reason}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs px-1.5 py-0.5 rounded border ${TYPE_COLORS[s.type] || ""}`}>{s.type}</span>
                              {s.cost > 0 && <span className="text-xs text-muted-foreground">${s.cost}</span>}
                            </div>
                          </div>
                          <button
                            onClick={() => handleAddSuggestion(s)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded bg-primary/20 text-primary hover:bg-primary/30"
                            data-testid={`button-add-suggestion-${s.id}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </CardContent>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-white flex items-center gap-2">
                <WandSparkles className="w-4 h-4 text-primary" />
                AI Route Optimizer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pb-4">
              <div className="rounded-lg border border-border bg-background/30 p-3">
                <p className="text-sm text-white font-medium">Suggested order</p>
                <p className="text-xs text-muted-foreground mt-1">Start with Meiji Shrine, then Harajuku, then TeamLab, ending at Shibuya Sky.</p>
              </div>
              <button className="w-full py-2 text-xs font-medium rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-colors">
                Apply optimization
              </button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-white flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-yellow-400" />
                Trip Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pb-4">
              {[
                "Book restaurants 2-3 weeks in advance",
                "Check local holidays for closures",
                "Download offline maps before arrival",
                "Exchange currency at airport or ATM",
              ].map((tip, i) => (
                <p key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">·</span> {tip}
                </p>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
