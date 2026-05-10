import { useState } from "react";
import { motion } from "framer-motion";
import { MOCK_USER_PROFILE } from "@/mock/users";
import { useAuth } from "@/hooks/useAuth";
import { Plane, Globe, Map, DollarSign, Star, Award, Calendar, Edit3, Save, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const ICON_MAP: Record<string, typeof Plane> = { Plane, Globe, Map, DollarSign, Star, Award };

export function ProfilePage() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || MOCK_USER_PROFILE.name,
    bio: MOCK_USER_PROFILE.bio,
  });
  const [tempProfile, setTempProfile] = useState(profile);

  const handleSave = () => {
    setProfile(tempProfile);
    setEditing(false);
  };

  const stats = [
    { label: "Trips", value: MOCK_USER_PROFILE.stats.trips, icon: Plane, color: "text-primary" },
    { label: "Countries", value: MOCK_USER_PROFILE.stats.countries, icon: Globe, color: "text-blue-400" },
    { label: "Cities", value: MOCK_USER_PROFILE.stats.cities, icon: MapPin, color: "text-green-400" },
    { label: "Days Traveled", value: MOCK_USER_PROFILE.stats.daysTraveled, icon: Calendar, color: "text-orange-400" },
    { label: "Total Spent", value: `$${MOCK_USER_PROFILE.stats.totalSpent.toLocaleString()}`, icon: DollarSign, color: "text-pink-400" },
    { label: "Shared", value: MOCK_USER_PROFILE.stats.sharedItineraries, icon: Star, color: "text-yellow-400" },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-white tracking-tight">Profile</h1>

      {/* Profile card */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-primary/30 via-secondary/20 to-transparent" />
        <CardContent className="pt-0 pb-6">
          <div className="flex items-end gap-4 -mt-8 mb-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold border-4 border-card shadow-lg">
              {(profile.name[0] || "U").toUpperCase()}
            </div>
            <div className="pb-1 flex-1">
              {editing ? (
                <Input
                  value={tempProfile.name}
                  onChange={e => setTempProfile(p => ({ ...p, name: e.target.value }))}
                  className="bg-background border-border text-white text-lg font-semibold h-8 w-48"
                />
              ) : (
                <h2 className="text-xl font-bold text-white">{profile.name}</h2>
              )}
              <p className="text-sm text-muted-foreground">{user?.email || MOCK_USER_PROFILE.email}</p>
            </div>
            <div className="pb-1">
              {editing ? (
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSave} className="bg-primary hover:bg-secondary text-white text-xs h-7" data-testid="button-save-profile">
                    <Save className="w-3 h-3 mr-1" /> Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setEditing(false)} className="border-border text-muted-foreground text-xs h-7">Cancel</Button>
                </div>
              ) : (
                <Button size="sm" variant="outline" onClick={() => setEditing(true)} className="border-border text-muted-foreground hover:text-white text-xs h-7" data-testid="button-edit-profile">
                  <Edit3 className="w-3 h-3 mr-1" /> Edit
                </Button>
              )}
            </div>
          </div>
          {editing ? (
            <textarea
              value={tempProfile.bio}
              onChange={e => setTempProfile(p => ({ ...p, bio: e.target.value }))}
              rows={3}
              className="w-full bg-background border border-border text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
          ) : (
            <p className="text-sm text-muted-foreground leading-relaxed">{profile.bio}</p>
          )}
          <p className="text-xs text-muted-foreground mt-2">Member since {MOCK_USER_PROFILE.joinedDate}</p>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card className="bg-card border-border">
              <CardContent className="pt-4 pb-4">
                <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Countries */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-white">Recent Countries</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {MOCK_USER_PROFILE.recentCountries.map(country => (
              <span key={country} className="px-3 py-1 text-sm bg-background border border-border rounded-full text-muted-foreground hover:border-primary/40 hover:text-white transition-colors">
                {country}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-white">Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MOCK_USER_PROFILE.achievements.map((ach, i) => {
              const Icon = ICON_MAP[ach.icon] || Star;
              return (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={`p-3 rounded-xl border ${ach.earned ? "border-primary/30 bg-primary/5" : "border-border bg-background/30 opacity-50"}`}
                >
                  <Icon className={`w-5 h-5 mb-1.5 ${ach.earned ? "text-primary" : "text-muted-foreground"}`} />
                  <p className="text-xs font-semibold text-white">{ach.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{ach.description}</p>
                  {!ach.earned && <p className="text-xs text-muted-foreground mt-1 italic">Locked</p>}
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
