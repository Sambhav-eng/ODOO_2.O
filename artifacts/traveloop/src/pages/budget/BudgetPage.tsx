import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";
import { MOCK_BUDGETS } from "@/mock/budgets";
import { MOCK_TRIPS } from "@/mock/trips";
import { DollarSign, TrendingUp, Plus, Receipt, AlertCircle, Sparkles, TrendingDown, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function BudgetPage() {
  const { id } = useParams<{ id: string }>();
  const trip = MOCK_TRIPS.find(t => t.id === id);
  const budget = MOCK_BUDGETS[id || ""] || MOCK_BUDGETS["trip-1"];
  const [expenses, setExpenses] = useState(budget.expenses);
  const [newExpense, setNewExpense] = useState({ description: "", amount: "", category: "Food & Dining" });
  const [showForm, setShowForm] = useState(false);

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget.total - totalSpent;
  const spentPercent = Math.min(100, (totalSpent / budget.total) * 100);
  const isOverBudget = totalSpent > budget.total;

  const handleAddExpense = () => {
    if (!newExpense.description || !newExpense.amount) return;
    setExpenses(prev => [...prev, {
      id: `e-${Date.now()}`,
      category: newExpense.category,
      description: newExpense.description,
      amount: Number(newExpense.amount),
      date: new Date().toISOString().split("T")[0],
    }]);
    setNewExpense({ description: "", amount: "", category: "Food & Dining" });
    setShowForm(false);
  };

  if (!trip) return <div className="text-muted-foreground">Trip not found</div>;

  const topCategory = [...budget.categories].sort((a, b) => b.spent - a.spent)[0];
  const savingsRate = budget.total > 0 ? Math.round(((budget.total - totalSpent) / budget.total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">{trip.title}</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Budget Command Center</p>
        </div>
        <Button
          onClick={() => setShowForm(s => !s)}
          className="bg-primary hover:bg-secondary text-white"
          data-testid="button-add-expense"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Expense
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Budget", value: `$${budget.total.toLocaleString()}`, icon: DollarSign, color: "text-primary" },
          { label: "Amount Spent", value: `$${totalSpent.toLocaleString()}`, icon: Receipt, color: isOverBudget ? "text-destructive" : "text-green-400" },
          { label: "Remaining", value: `$${Math.abs(remaining).toLocaleString()}`, icon: TrendingUp, color: isOverBudget ? "text-destructive" : "text-blue-400", suffix: isOverBudget ? " over" : " left" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="bg-card border-border">
              <CardHeader className="pb-2 flex-row items-center justify-between">
                <CardTitle className="text-sm text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}<span className="text-sm font-normal text-muted-foreground">{stat.suffix}</span></p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Overall progress */}
      <Card className="bg-card border-border">
        <CardContent className="pt-5 pb-5">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Overall spend</span>
            <span className={isOverBudget ? "text-destructive font-medium" : "text-white font-medium"}>{spentPercent.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-background rounded-full h-2.5">
            <div
              className={`h-2.5 rounded-full transition-all ${isOverBudget ? "bg-destructive" : spentPercent > 80 ? "bg-yellow-500" : "bg-primary"}`}
              style={{ width: `${spentPercent}%` }}
            />
          </div>
          {isOverBudget && (
            <p className="text-xs text-destructive mt-2 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Over budget by ${Math.abs(remaining).toLocaleString()}</p>
          )}
        </CardContent>
      </Card>

      {/* AI Insight Panel */}
      <Card className="bg-card border-primary/20 overflow-hidden">
        <div className="h-0.5 w-full bg-gradient-to-r from-primary via-purple-400 to-pink-500" />
        <CardContent className="pt-4 pb-4">
          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/20 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold text-white">AI Budget Analysis</p>
                <span className="text-xs px-1.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">Live</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                <div className="rounded-lg border border-border bg-background/30 p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <TrendingDown className="w-3.5 h-3.5 text-green-400" />
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Top Spend</p>
                  </div>
                  <p className="text-sm font-semibold text-white">{topCategory?.name || "—"}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">${topCategory?.spent.toLocaleString() || 0} so far</p>
                </div>
                <div className="rounded-lg border border-border bg-background/30 p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Zap className="w-3.5 h-3.5 text-primary" />
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Savings Rate</p>
                  </div>
                  <p className={`text-sm font-semibold ${savingsRate > 0 ? "text-green-400" : "text-destructive"}`}>{savingsRate}%</p>
                  <p className="text-xs text-muted-foreground mt-0.5">of total budget</p>
                </div>
                <div className="rounded-lg border border-border bg-background/30 p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Recommendation</p>
                  </div>
                  <p className="text-sm text-white font-medium">
                    {isOverBudget
                      ? "Reduce dining spend"
                      : spentPercent > 80
                      ? "On track — watch transport"
                      : "Good pace — room for upgrades"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut + legend */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">By Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={150} height={150}>
                <PieChart>
                  <Pie data={budget.categories} cx="50%" cy="50%" innerRadius={46} outerRadius={70} paddingAngle={3} dataKey="spent">
                    {budget.categories.map((entry, i) => (
                      <Cell key={i} fill={entry.color} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#111318", border: "1px solid #22252E", borderRadius: 8, color: "#F8FAFC", fontSize: 12 }} formatter={(v: number) => [`$${v}`, "Spent"]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2.5">
                {budget.categories.map(cat => (
                  <div key={cat.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <span className="w-2 h-2 rounded-full inline-block flex-shrink-0" style={{ background: cat.color }} />
                        {cat.name}
                      </span>
                      <span className="text-white font-medium">${cat.spent}</span>
                    </div>
                    <Progress value={cat.budget > 0 ? (cat.spent / cat.budget) * 100 : 0} className="h-1" />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Spending Timeline */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">Spending Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            {budget.timeline.length > 0 ? (
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={budget.timeline}>
                  <defs>
                    <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#22252E" />
                  <XAxis dataKey="date" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#111318", border: "1px solid #22252E", borderRadius: 8, color: "#F8FAFC" }} />
                  <Area type="monotone" dataKey="amount" stroke="#8B5CF6" strokeWidth={2} fill="url(#spendGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-40 flex items-center justify-center text-muted-foreground text-sm">
                No spending timeline data yet
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Budget vs Spent comparison bar chart */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-white">Budget vs Spent by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={budget.categories} barGap={4} barCategoryGap="28%">
              <CartesianGrid strokeDasharray="3 3" stroke="#22252E" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#111318", border: "1px solid #22252E", borderRadius: 8, color: "#F8FAFC", fontSize: 12 }}
                formatter={(v: number) => [`$${v}`]}
              />
              <Legend formatter={(v) => <span style={{ color: "#94A3B8", fontSize: 11 }}>{v}</span>} />
              <Bar dataKey="budget" name="Budget" fill="#8B5CF6" fillOpacity={0.3} radius={[4, 4, 0, 0]} />
              <Bar dataKey="spent" name="Spent" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Add expense form */}
      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="bg-card border-border border-primary/30">
            <CardContent className="pt-5 pb-5">
              <p className="text-sm font-medium text-white mb-3">New Expense</p>
              <div className="flex gap-3 flex-wrap">
                <Input
                  placeholder="Description"
                  value={newExpense.description}
                  onChange={e => setNewExpense(p => ({ ...p, description: e.target.value }))}
                  className="bg-background border-border text-white flex-1 min-w-48"
                />
                <Input
                  type="number"
                  placeholder="Amount ($)"
                  value={newExpense.amount}
                  onChange={e => setNewExpense(p => ({ ...p, amount: e.target.value }))}
                  className="bg-background border-border text-white w-32"
                />
                <select
                  value={newExpense.category}
                  onChange={e => setNewExpense(p => ({ ...p, category: e.target.value }))}
                  className="bg-background border border-border text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {budget.categories.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                <Button onClick={handleAddExpense} className="bg-primary hover:bg-secondary text-white">Save</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Expense list */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-white">Expense Log</CardTitle>
        </CardHeader>
        <CardContent>
          {expenses.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground text-sm">No expenses yet</p>
          ) : (
            <div className="space-y-2">
              {expenses.map((expense, i) => (
                <motion.div
                  key={expense.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center justify-between py-2.5 border-b border-border last:border-0"
                >
                  <div>
                    <p className="text-sm text-white font-medium">{expense.description}</p>
                    <p className="text-xs text-muted-foreground">{expense.category} · {expense.date}</p>
                  </div>
                  <span className="text-sm font-semibold text-white">${expense.amount.toLocaleString()}</span>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
