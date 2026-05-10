import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTrips } from "@/hooks/useTrips";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export function TripFormPage() {
  const { addTrip } = useTrips();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: 0,
  });

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      handleNext();
      return;
    }
    
    addTrip({
      ...formData,
      status: "Upcoming",
      spent: 0,
      coverGradient: "linear-gradient(135deg, #10B981, #3B82F6)",
      coverColor: "#10B981"
    });
    navigate("/trips");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Initialize Mission</h1>
        <p className="text-muted-foreground mt-1">Configure your next deployment parameters.</p>
      </div>

      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-2 flex-1 rounded-full ${step >= i ? 'bg-primary' : 'bg-card border border-border'}`} />
        ))}
      </div>

      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div 
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-white mb-4">Mission Identity</h2>
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-white">Operation Title</Label>
                    <Input id="title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="bg-background border-border text-white" placeholder="e.g. Project Tokyo" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="destination" className="text-white">Primary Destination</Label>
                    <Input id="destination" value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} className="bg-background border-border text-white" placeholder="e.g. Tokyo, Japan" required />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-white mb-4">Timeframe</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate" className="text-white">Launch Date</Label>
                      <Input id="startDate" type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} className="bg-background border-border text-white [color-scheme:dark]" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endDate" className="text-white">Return Date</Label>
                      <Input id="endDate" type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} className="bg-background border-border text-white [color-scheme:dark]" required />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-white mb-4">Resource Allocation</h2>
                  <div className="space-y-2">
                    <Label htmlFor="budget" className="text-white">Total Budget ($)</Label>
                    <Input id="budget" type="number" min="0" value={formData.budget} onChange={e => setFormData({...formData, budget: Number(e.target.value)})} className="bg-background border-border text-white" placeholder="e.g. 5000" required />
                  </div>
                </div>
              )}
            </motion.div>

            <div className="flex justify-between pt-6 border-t border-border">
              <Button type="button" variant="outline" onClick={handlePrev} disabled={step === 1} className="border-border text-white hover:bg-background">
                Previous
              </Button>
              <Button type="submit" className="bg-primary hover:bg-secondary text-white">
                {step === 3 ? 'Deploy Mission' : 'Next Phase'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
