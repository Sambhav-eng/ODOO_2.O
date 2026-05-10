import { Outlet } from "react-router-dom";
import { Compass } from "lucide-react";
import { motion } from "framer-motion";

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] rounded-full pointer-events-none" />

      <header className="w-full p-6 flex items-center absolute top-0 z-10">
        <Compass className="w-8 h-8 text-primary mr-2" />
        <span className="font-bold text-xl tracking-tight text-white">Traveloop</span>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="glass rounded-xl p-8 shadow-2xl relative">
            <Outlet />
          </div>
        </motion.div>
      </main>
    </div>
  );
}
