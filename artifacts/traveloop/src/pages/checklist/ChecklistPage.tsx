import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { DEFAULT_CHECKLIST, ChecklistCategory } from "@/mock/checklists";
import { MOCK_TRIPS } from "@/mock/trips";
import { CheckSquare, Square, Plus, Trash2, Package, Smartphone, FileText, Shirt, Droplet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const ICON_MAP: Record<string, typeof Package> = {
  FileText, Shirt, Smartphone, Droplet, Package,
};

export function ChecklistPage() {
  const { id } = useParams<{ id: string }>();
  const trip = MOCK_TRIPS.find(t => t.id === id);
  const [categories, setCategories] = useState<ChecklistCategory[]>(DEFAULT_CHECKLIST);
  const [newItems, setNewItems] = useState<Record<string, string>>({});

  const totalItems = categories.reduce((sum, c) => sum + c.items.length, 0);
  const packedItems = categories.reduce((sum, c) => sum + c.items.filter(i => i.packed).length, 0);
  const overallProgress = totalItems > 0 ? (packedItems / totalItems) * 100 : 0;

  const toggleItem = (catId: string, itemId: string) => {
    setCategories(prev => prev.map(cat => {
      if (cat.id !== catId) return cat;
      return {
        ...cat,
        items: cat.items.map(item =>
          item.id === itemId ? { ...item, packed: !item.packed } : item
        ),
      };
    }));
  };

  const addItem = (catId: string) => {
    const label = newItems[catId]?.trim();
    if (!label) return;
    setCategories(prev => prev.map(cat => {
      if (cat.id !== catId) return cat;
      return {
        ...cat,
        items: [...cat.items, { id: `custom-${Date.now()}`, label, packed: false }],
      };
    }));
    setNewItems(prev => ({ ...prev, [catId]: "" }));
  };

  const removeItem = (catId: string, itemId: string) => {
    setCategories(prev => prev.map(cat => {
      if (cat.id !== catId) return cat;
      return { ...cat, items: cat.items.filter(i => i.id !== itemId) };
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          {trip ? `${trip.title} — ` : ""}Packing Checklist
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">{packedItems} of {totalItems} items packed</p>
      </div>

      {/* Overall progress */}
      <Card className="bg-card border-border">
        <CardContent className="pt-5 pb-5">
          <div className="flex justify-between text-sm mb-3">
            <span className="text-white font-medium">Overall Progress</span>
            <span className="text-primary font-semibold">{overallProgress.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-background rounded-full h-3">
            <motion.div
              className="h-3 rounded-full bg-gradient-to-r from-primary to-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${overallProgress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          {overallProgress === 100 && (
            <p className="text-xs text-green-400 mt-2 flex items-center gap-1">All packed! Ready to go.</p>
          )}
        </CardContent>
      </Card>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat, catIndex) => {
          const packed = cat.items.filter(i => i.packed).length;
          const progress = cat.items.length > 0 ? (packed / cat.items.length) * 100 : 0;
          const Icon = ICON_MAP[cat.icon] || Package;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.07 }}
            >
              <Card className="bg-card border-border h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
                      <Icon className="w-4 h-4 text-primary" />
                      {cat.name}
                    </CardTitle>
                    <span className="text-xs text-muted-foreground">{packed}/{cat.items.length}</span>
                  </div>
                  <Progress value={progress} className="h-1 mt-1" />
                </CardHeader>
                <CardContent className="space-y-1.5">
                  {cat.items.map(item => (
                    <div
                      key={item.id}
                      className="flex items-center gap-2 py-1 group"
                    >
                      <button
                        onClick={() => toggleItem(cat.id, item.id)}
                        className="text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
                        data-testid={`checkbox-${item.id}`}
                      >
                        {item.packed
                          ? <CheckSquare className="w-4 h-4 text-primary" />
                          : <Square className="w-4 h-4" />}
                      </button>
                      <span className={`text-sm flex-1 transition-colors ${item.packed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {item.label}
                      </span>
                      <button
                        onClick={() => removeItem(cat.id, item.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <div className="flex gap-2 mt-2 pt-2 border-t border-border">
                    <Input
                      placeholder="Add item..."
                      value={newItems[cat.id] || ""}
                      onChange={e => setNewItems(prev => ({ ...prev, [cat.id]: e.target.value }))}
                      onKeyDown={e => e.key === "Enter" && addItem(cat.id)}
                      className="h-7 text-xs bg-background border-border text-white"
                    />
                    <Button
                      size="sm"
                      onClick={() => addItem(cat.id)}
                      className="h-7 bg-primary/20 hover:bg-primary/40 text-primary border border-primary/30"
                      data-testid={`button-add-item-${cat.id}`}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
