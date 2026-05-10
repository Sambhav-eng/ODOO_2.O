import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_COMMUNITY, TRENDING_DESTINATIONS } from "@/mock/community";
import { Heart, MessageCircle, Share2, MapPin, Calendar, DollarSign, TrendingUp, Search, Bookmark, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function CommunityPage() {
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  const allTags = ["All", "Culture", "Adventure", "Beach", "Food", "Nature", "Japan", "Italy", "Greece"];

  const filtered = MOCK_COMMUNITY.filter(post => {
    const matchSearch = !search || post.title.toLowerCase().includes(search.toLowerCase()) || post.destination.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === "All" || post.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  const handleLike = (postId: string, baseLikes: number) => {
    const isLiked = liked[postId];
    setLiked(prev => ({ ...prev, [postId]: !isLiked }));
    setLikes(prev => ({ ...prev, [postId]: isLiked ? baseLikes : baseLikes + 1 }));
  };

  const handleSave = (postId: string) => {
    setSaved(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Community</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Discover itineraries shared by fellow travelers</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{MOCK_COMMUNITY.length} itineraries</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main feed */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex gap-3 flex-wrap items-center">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search destinations, trips..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 bg-card border-border text-white"
                data-testid="input-search-community"
              />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    activeTag === tag
                      ? "bg-primary/20 text-primary border-primary/40 shadow-[0_0_10px_rgba(139,92,246,0.15)]"
                      : "border-border text-muted-foreground hover:border-primary/30 hover:text-white"
                  }`}
                  data-testid={`tag-filter-${tag}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            <div className="space-y-4">
              {filtered.map((post, i) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Card className="bg-card border-border overflow-hidden hover:border-primary/30 transition-all group hover:shadow-lg hover:shadow-primary/5">
                    <div
                      className="h-32 w-full transition-all opacity-50 group-hover:opacity-70"
                      style={{ background: post.coverGradient }}
                    />
                    <CardContent className="pt-4 pb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-md">
                          {post.author.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-white">{post.author.name}</span>
                            <span className="text-xs text-muted-foreground">{post.author.handle}</span>
                            <span className="text-xs text-muted-foreground ml-auto">· {post.createdAt}</span>
                          </div>
                          <h3 className="text-base font-bold text-white mt-1 leading-snug">{post.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{post.description}</p>
                          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground flex-wrap">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{post.destination}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.days} days</span>
                            <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />${post.budget.toLocaleString()}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 mt-2.5">
                            {post.tags.map(tag => (
                              <button
                                key={tag}
                                onClick={() => setActiveTag(tag)}
                                className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                              >
                                {tag}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border">
                        <button
                          onClick={() => handleLike(post.id, post.likes)}
                          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all ${
                            liked[post.id]
                              ? "text-primary bg-primary/10 border border-primary/20"
                              : "text-muted-foreground hover:text-primary hover:bg-primary/5 border border-transparent"
                          }`}
                          data-testid={`button-like-${post.id}`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${liked[post.id] ? "fill-current" : ""}`} />
                          {(likes[post.id] ?? post.likes).toLocaleString()}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg text-muted-foreground hover:text-white hover:bg-white/5 border border-transparent transition-colors">
                          <MessageCircle className="w-3.5 h-3.5" />
                          {post.comments}
                        </button>
                        <button
                          onClick={() => handleSave(post.id)}
                          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all ${
                            saved[post.id]
                              ? "text-yellow-400 bg-yellow-400/10 border-yellow-400/20"
                              : "text-muted-foreground border-transparent hover:bg-white/5 hover:text-white"
                          }`}
                          data-testid={`button-save-${post.id}`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${saved[post.id] ? "fill-current" : ""}`} />
                          {saved[post.id] ? "Saved" : "Save"}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg text-muted-foreground hover:text-white hover:bg-white/5 border border-transparent transition-colors ml-auto">
                          <Share2 className="w-3.5 h-3.5" />
                          Share
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              {filtered.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-20 text-center border border-dashed border-border rounded-xl"
                >
                  <Globe className="w-8 h-8 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-muted-foreground">No itineraries found</p>
                  <p className="text-xs text-muted-foreground mt-1">Try a different tag or search term</p>
                </motion.div>
              )}
            </div>
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card className="bg-card border-border overflow-hidden">
            <div className="p-4 border-b border-border flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-white">Trending</span>
            </div>
            <div className="p-3 space-y-1">
              {TRENDING_DESTINATIONS.map((dest, i) => (
                <motion.button
                  key={dest.name}
                  whileHover={{ x: 3 }}
                  onClick={() => setSearch(dest.name)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-background/50 transition-colors cursor-pointer group"
                >
                  <span className="text-xs text-muted-foreground w-4 font-mono">{i + 1}</span>
                  <div className="w-8 h-8 rounded-md flex-shrink-0 opacity-70 group-hover:opacity-90 transition-opacity" style={{ background: dest.gradient }} />
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{dest.name}</p>
                    <p className="text-xs text-muted-foreground">{dest.posts.toLocaleString()} posts</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </Card>

          <Card className="bg-card border-border overflow-hidden">
            <div className="h-0.5 bg-gradient-to-r from-primary to-pink-500" />
            <div className="p-4 border-b border-border">
              <span className="text-sm font-semibold text-white">Share Your Trip</span>
            </div>
            <div className="p-4 space-y-3">
              <p className="text-xs text-muted-foreground leading-relaxed">Inspire thousands of travelers by sharing your itinerary with the Traveloop community.</p>
              <button
                className="w-full py-2.5 text-xs font-semibold border border-primary/30 text-primary rounded-lg hover:bg-primary/10 transition-colors"
                data-testid="button-share-itinerary"
              >
                Share an Itinerary
              </button>
            </div>
          </Card>

          <Card className="bg-card border-border">
            <div className="p-4 border-b border-border">
              <span className="text-sm font-semibold text-white">Community Stats</span>
            </div>
            <div className="p-4 grid grid-cols-2 gap-3">
              {[
                { label: "Travelers", value: "18.4k" },
                { label: "Itineraries", value: "6.2k" },
                { label: "Countries", value: "94" },
                { label: "Reviews", value: "41k" },
              ].map(stat => (
                <div key={stat.label} className="text-center p-2 rounded-lg bg-background/30 border border-border">
                  <p className="text-base font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
