import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Cpu, Crosshair, Zap, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeColor = "blue" | "green" | "red" | "purple" | "yellow";

const themeConfig = {
  blue: {
    primary: "text-cyan-500",
    border: "border-cyan-500",
    glow: "shadow-[0_0_30px_-5px_rgba(6,182,212,0.6)]",
    bg: "bg-cyan-500",
    gradient: "from-cyan-500/20 to-transparent",
    selection: "bg-cyan-500/20",
  },
  green: {
    primary: "text-emerald-500",
    border: "border-emerald-500",
    glow: "shadow-[0_0_30px_-5px_rgba(16,185,129,0.6)]",
    bg: "bg-emerald-500",
    gradient: "from-emerald-500/20 to-transparent",
    selection: "bg-emerald-500/20",
  },
  red: {
    primary: "text-red-600",
    border: "border-red-600",
    glow: "shadow-[0_0_30px_-5px_rgba(220,38,38,0.6)]",
    bg: "bg-red-600",
    gradient: "from-red-600/20 to-transparent",
    selection: "bg-red-600/20",
  },
  purple: {
    primary: "text-purple-500",
    border: "border-purple-500",
    glow: "shadow-[0_0_30px_-5px_rgba(168,85,247,0.6)]",
    bg: "bg-purple-500",
    gradient: "from-purple-500/20 to-transparent",
    selection: "bg-purple-500/20",
  },
  yellow: {
    primary: "text-yellow-500",
    border: "border-yellow-500",
    glow: "shadow-[0_0_30px_-5px_rgba(234,179,8,0.6)]",
    bg: "bg-yellow-500",
    gradient: "from-yellow-500/20 to-transparent",
    selection: "bg-yellow-500/20",
  },
};

const features = [
  { id: "aimbot", label: "Aimbot Legit", icon: Crosshair },
  { id: "sensi2x", label: "Melhorar Sensi 2x", icon: Zap },
  { id: "sensi4x", label: "Melhorar Sensi 4x", icon: Zap },
  { id: "nolag", label: "Remover Lag", icon: Cpu },
];

const SnowEffect = () => {
  const flakes = Array.from({ length: 50 });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {flakes.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: -20,
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
            opacity: 0,
          }}
          animate={{
            y: typeof window !== "undefined" ? window.innerHeight + 20 : 1000,
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 3,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
          className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
          style={{
            left: 0, // Position is handled by initial x
          }}
        />
      ))}
    </div>
  );
};

export default function CheatMenu() {
  const [activeTheme, setActiveTheme] = useState<ThemeColor>("blue");
  const [activeFeatures, setActiveFeatures] = useState<Record<string, boolean>>({});
  const [launchState, setLaunchState] = useState<"idle" | "garena" | "loading">("idle");

  const toggleFeature = (id: string) => {
    setActiveFeatures((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const launchGame = () => {
    setLaunchState("garena");
    setTimeout(() => {
      setLaunchState("loading");
    }, 2500);
  };

  const currentTheme = themeConfig[activeTheme];

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Game Launch Overlay */}
      <AnimatePresence>
        {launchState !== "idle" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
          >
            {launchState === "garena" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <div className="flex gap-1 mb-4">
                   <div className="w-8 h-8 bg-orange-600 rounded-tl-xl rounded-br-xl" />
                   <div className="w-8 h-8 bg-orange-600 rounded-tl-xl rounded-br-xl opacity-80" />
                   <div className="w-8 h-8 bg-orange-600 rounded-tl-xl rounded-br-xl opacity-60" />
                </div>
                <h1 className="text-white font-bold text-4xl tracking-widest font-sans">GARENA</h1>
              </motion.div>
            )}

            {launchState === "loading" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full relative"
              >
                {/* Background Image Placeholder */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
                
                <div className="absolute bottom-10 left-0 right-0 px-10 flex flex-col gap-2">
                  <h2 className="text-white text-2xl font-display font-bold italic tracking-wider mb-2">LOADING...</h2>
                  <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4, ease: "easeInOut" }}
                      className="h-full bg-yellow-500"
                    />
                  </div>
                  <p className="text-zinc-500 text-xs text-center mt-2">Carregando recursos... (Simulação)</p>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                   <h1 className="text-6xl font-black text-white italic drop-shadow-lg font-display text-shadow">FREE FIRE</h1>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Snow Effect */}
      <SnowEffect />

      {/* Background Grid & Ambient Light */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Dynamic Ambient Background Glow */}
      <motion.div 
        animate={{
          background: `radial-gradient(circle at 50% 50%, ${
            activeTheme === 'blue' ? '#06b6d4' :
            activeTheme === 'green' ? '#10b981' :
            activeTheme === 'red' ? '#dc2626' :
            activeTheme === 'purple' ? '#a855f7' :
            '#eab308'
          }20 0%, transparent 70%)`
        }}
        className="absolute inset-0 pointer-events-none transition-colors duration-700"
      />

      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, type: "spring" }}
        className={cn(
          "w-full max-w-md relative z-10 bg-zinc-950/80 backdrop-blur-xl border border-zinc-800/50 rounded-xl overflow-hidden transition-all duration-500",
          currentTheme.glow,
          currentTheme.border
        )}
      >
        {/* Header */}
        <div className="p-6 pb-4 border-b border-white/5 relative">
          <motion.div 
            className={cn("absolute inset-0 opacity-20 pointer-events-none bg-gradient-to-b", currentTheme.gradient)}
          />
          <h1 className={cn("text-3xl font-black font-display tracking-wider uppercase text-center flex items-center justify-center gap-3", currentTheme.primary)}>
            <Crosshair className="w-8 h-8" />
            <span className="drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              Gerencia é Mídia
            </span>
          </h1>
          <p className="text-zinc-500 text-center text-xs uppercase tracking-[0.2em] mt-2 font-medium">
            Painel de Controle v2.0
          </p>
        </div>

        {/* Color Picker */}
        <div className="flex justify-center gap-4 py-6 px-4 bg-black/20">
          {(Object.keys(themeConfig) as ThemeColor[]).map((color) => (
            <button
              key={color}
              onClick={() => setActiveTheme(color)}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-all duration-300 relative group",
                activeTheme === color ? "scale-110 border-white shadow-[0_0_15px_currentColor]" : "border-transparent scale-100 hover:scale-110 opacity-70 hover:opacity-100",
                color === "blue" && "bg-cyan-500 text-cyan-500",
                color === "green" && "bg-emerald-500 text-emerald-500",
                color === "red" && "bg-red-600 text-red-600",
                color === "purple" && "bg-purple-500 text-purple-500",
                color === "yellow" && "bg-yellow-500 text-yellow-500"
              )}
              aria-label={`Select ${color} theme`}
            >
              {activeTheme === color && (
                <motion.div
                  layoutId="activeColor"
                  className="absolute inset-0 rounded-full ring-2 ring-offset-2 ring-offset-black ring-white/50"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Features List */}
        <div className="p-6 space-y-3">
          {features.map((feature) => {
            const isActive = activeFeatures[feature.id];
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleFeature(feature.id)}
                className={cn(
                  "group relative flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all duration-300 overflow-hidden",
                  isActive 
                    ? cn("bg-white/5 border-white/10", currentTheme.border) 
                    : "bg-black/40 border-zinc-800 hover:border-zinc-700"
                )}
              >
                {/* Active Background Fill Effect */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ x: "-100%" }}
                      animate={{ x: "0%" }}
                      exit={{ x: "-100%" }}
                      transition={{ duration: 0.4, ease: "circOut" }}
                      className={cn("absolute inset-0 opacity-10 pointer-events-none", currentTheme.bg)}
                    />
                  )}
                </AnimatePresence>

                <div className="flex items-center gap-4 relative z-10">
                  <div className={cn(
                    "p-2 rounded-md transition-colors duration-300",
                    isActive ? "text-white" : "text-zinc-500 group-hover:text-zinc-300",
                    isActive && currentTheme.bg
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={cn(
                    "font-bold text-lg tracking-wide transition-colors duration-300",
                    isActive ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                  )}>
                    {feature.label}
                  </span>
                </div>

                {/* Custom Checkbox */}
                <div className={cn(
                  "w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-300 relative z-10",
                  isActive 
                    ? cn("bg-transparent border-current shadow-[0_0_10px_currentColor]", currentTheme.primary) 
                    : "border-zinc-700 group-hover:border-zinc-500 bg-black/50"
                )}>
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Check className="w-4 h-4 stroke-[4]" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Launch Button */}
        <div className="px-6 pb-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={launchGame}
            className={cn(
              "w-full py-4 rounded-lg font-black font-display text-xl uppercase tracking-widest relative overflow-hidden group transition-all duration-300",
              "border-2 shadow-[0_0_20px_rgba(0,0,0,0.5)]",
              currentTheme.bg,
              currentTheme.border,
              "text-black" // Contrast for filled button
            )}
          >
            <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Crosshair className="w-6 h-6" />
              ABRIR FREE FIRE
            </span>
          </motion.button>
        </div>

        {/* Footer Status */}
        <div className="px-6 pb-6 pt-2">
          <div className="flex items-center justify-between text-[10px] text-zinc-600 uppercase tracking-widest font-mono">
            <span>Status: <span className="text-green-500 animate-pulse">Undetected</span></span>
            <span>Ping: <span className="text-white">14ms</span></span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
