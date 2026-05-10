import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MapPin, DollarSign, Calendar, ArrowRight, Zap, Globe, Clock, AlertCircle, Star, ChevronRight, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";

type Suggestion = {
  id: string;
  type: "activity" | "food" | "accommodation" | "transport" | "hidden_gem";
  title: string;
  description: string;
  estimatedCost: number;
  duration: string;
  tags: string[];
  aiScore: number;
};

type AIResult = {
  destination: string;
  overview: string;
  bestTime: string;
  currency: string;
  language: string;
  dailyBudgetEstimate: { budget: number; mid: number; luxury: number };
  recommendedTier: string;
  warnings: string[];
  suggestions: Suggestion[];
  generatedAt: string;
};

const TYPE_CONFIG: Record<string, { label: string; color: string; icon: typeof Globe }> = {
  activity: { label: "Activity", color: "text-purple-400 border-purple-500/30 bg-purple-500/10", icon: Zap },
  food: { label: "Food & Drink", color: "text-orange-400 border-orange-500/30 bg-orange-500/10", icon: Star },
  accommodation: { label: "Stay", color: "text-blue-400 border-blue-500/30 bg-blue-500/10", icon: Globe },
  transport: { label: "Transport", color: "text-green-400 border-green-500/30 bg-green-500/10", icon: ArrowRight },
  hidden_gem: { label: "Hidden Gem", color: "text-pink-400 border-pink-500/30 bg-pink-500/10", icon: Star },
};

const LOADING_MESSAGES = [
  "Scanning destination intelligence...",
  "Cross-referencing 140k+ traveler reports...",
  "Applying preference modeling...",
  "Ranking experiences by AI score...",
  "Compiling your mission brief...",
];

export function AIPlannerPage() {
  const [form, setForm] = useState({ destination: "", budget: "", days: "" });
  const [result, setResult] = useState<AIResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(0);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(4);
  const resultRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.destination.trim()) return;

    setLoading(true);
    setResult(null);
    setError("");
    setVisibleCount(4);
    setLoadingMsg(0);

    intervalRef.current = setInterval(() => {
      setLoadingMsg(prev => (prev + 1) % LOADING_MESSAGES.length);
    }, 900);

    try {
      const res = await fetch("/api/ai/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: form.destination,
          budget: form.budget ? Number(form.budget) : undefined,
          days: form.days ? Number(form.days) : undefined,
        }),
      });

      if (!res.ok) throw new Error("AI service unavailable");
      const data: AIResult = await res.json();
      setResult(data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch {
      setError("Unable to reach AI service. Check that the API server is running.");
    } finally {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xs text-primary font-medium uppercase tracking-widest">AI-Powered</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Trip Planner</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Enter a destination and let the AI build your travel brief.</p>
        </div>
      </div>

      <Card className="bg-card border-border border-primary/20 overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-primary via-purple-400 to-pink-500" />
        <CardContent className="pt-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1 space-y-1.5">
                <Label className="text-white text-xs uppercase tracking-widest">Destination</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Tokyo, Paris, Seoul..."
                    value={form.destination}
                    onChange={e => setForm(p => ({ ...p, destination: e.target.value }))}
                    className="pl-9 bg-background border-border text-white"
                    required
                    data-testid="input-destination"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-white text-xs uppercase tracking-widest">Total Budget ($)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="e.g. 3000"
                    value={form.budget}
                    onChange={e => setForm(p => ({ ...p, budget: e.target.value }))}
                    className="pl-9 bg-background border-border text-white"
                    min={0}
                    data-testid="input-budget"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-white text-xs uppercase tracking-widest">Trip Length (days)</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="e.g. 7"
                    value={form.days}
                    onChange={e => setForm(p => ({ ...p, days: e.target.value }))}
                    className="pl-9 bg-background border-border text-white"
                    min={1}
                    max={90}
                    data-testid="input-days"
                  />
                </div>
              </div>
            </div>
            <Button
              type="submit"
              disabled={loading || !form.destination.trim()}
              className="bg-primary hover:bg-secondary text-white font-medium gap-2 disabled:opacity-60"
              data-testid="button-generate"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate AI Brief
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Card className="bg-card border-border border-primary/20">
              <CardContent className="py-10 flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                </div>
                <div className="text-center">
                  <p className="text-white font-medium">Processing destination intelligence</p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={loadingMsg}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.3 }}
                      className="text-sm text-muted-foreground mt-1"
                    >
                      {LOADING_MESSAGES[loadingMsg]}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <div className="flex gap-1.5">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-primary"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card className="bg-card border-destructive/30">
            <CardContent className="py-4 flex items-center gap-3">
              <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
              <p className="text-sm text-destructive">{error}</p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div
            ref={resultRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Mission Brief: {result.destination}</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Generated {new Date(result.generatedAt).toLocaleTimeString()} · {result.suggestions.length} recommendations
                </p>
              </div>
              <Link
                to="/trips/new"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-secondary text-white text-sm font-medium rounded-lg transition-colors"
              >
                Plan this Trip <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <Card className="bg-card border-border lg:col-span-2">
                <CardContent className="pt-5 pb-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.overview}</p>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="p-3 rounded-lg border border-border bg-background/30">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Best Time</p>
                      <p className="text-sm text-white">{result.bestTime}</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-background/30">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Currency</p>
                      <p className="text-sm text-white">{result.currency} · {result.language}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-white">Daily Budget Range</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 pb-5">
                  {[
                    { label: "Budget", value: result.dailyBudgetEstimate.budget, color: "text-green-400" },
                    { label: "Mid-range", value: result.dailyBudgetEstimate.mid, color: "text-primary" },
                    { label: "Luxury", value: result.dailyBudgetEstimate.luxury, color: "text-yellow-400" },
                  ].map(tier => (
                    <div key={tier.label} className="flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">{tier.label}</span>
                      <span className={`text-sm font-semibold ${tier.color}`}>${tier.value}/day</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {result.warnings.length > 0 && (
              <Card className="bg-card border-yellow-500/20">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-yellow-400" />
                    <p className="text-sm font-medium text-yellow-400">Mission Notes</p>
                  </div>
                  <div className="space-y-1">
                    {result.warnings.map((w, i) => (
                      <p key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                        <span className="text-yellow-400 mt-0.5">·</span> {w}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-white">AI-Curated Experiences</h3>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Zap className="w-3 h-3 text-primary" />
                  Ranked by AI score
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.suggestions.slice(0, visibleCount).map((s, i) => {
                  const config = TYPE_CONFIG[s.type] || TYPE_CONFIG.activity;
                  const Icon = config.icon;
                  return (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                    >
                      <Card className="bg-card border-border hover:border-primary/30 transition-all h-full">
                        <CardContent className="pt-4 pb-4">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span className={`text-xs px-2 py-0.5 rounded-full border ${config.color}`}>
                                  {config.label}
                                </span>
                                <div className="flex items-center gap-1 ml-auto">
                                  <Zap className="w-3 h-3 text-primary" />
                                  <span className="text-xs text-primary font-bold">{s.aiScore}</span>
                                </div>
                              </div>
                              <h4 className="text-sm font-semibold text-white leading-snug">{s.title}</h4>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed mb-3">{s.description}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              {s.estimatedCost === 0 ? "Free" : `~$${s.estimatedCost}`}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {s.duration}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {s.tags.map(tag => (
                              <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-background/50 border border-border text-muted-foreground">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
              {visibleCount < result.suggestions.length && (
                <motion.div className="mt-4 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                  <button
                    onClick={() => setVisibleCount(v => v + 4)}
                    className="px-5 py-2 text-sm border border-border text-muted-foreground rounded-lg hover:border-primary/40 hover:text-white transition-colors"
                    data-testid="button-show-more"
                  >
                    Show {result.suggestions.length - visibleCount} more
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
