import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Compass, AlertCircle } from "lucide-react";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-3 mb-2">
        <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
          <Compass className="w-6 h-6 text-primary" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground text-sm mt-1">Sign in to your mission control.</p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-white text-xs uppercase tracking-widest">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="pilot@traveloop.app"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-background/50 border-border text-white placeholder:text-muted-foreground focus:border-primary"
            required
            data-testid="input-email"
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label htmlFor="password" className="text-white text-xs uppercase tracking-widest">Password</Label>
            <button type="button" className="text-xs text-primary hover:text-white transition-colors">Forgot?</button>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-background/50 border-border text-white placeholder:text-muted-foreground focus:border-primary"
            required
            data-testid="input-password"
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-secondary text-white font-medium glow-purple transition-all disabled:opacity-70"
          data-testid="button-submit"
        >
          {loading ? "Authenticating..." : "Initialize Launch"}
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center">
          <span className="px-3 bg-card text-xs text-muted-foreground">or</span>
        </div>
      </div>

      <div className="text-center text-sm text-muted-foreground">
        New to Traveloop?{" "}
        <Link to="/signup" className="text-primary hover:text-white transition-colors font-medium">
          Create an account
        </Link>
      </div>
    </div>
  );
}
