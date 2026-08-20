import React from "react";
import { Link } from "react-router-dom";
import { Anchor, ArrowRight, Activity, Map, Search, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface-bg flex flex-col font-sans select-none">
      {/* Landing Navbar */}
      <header className="h-20 bg-white/70 backdrop-blur-md border-b border-ambient-grey/30 sticky top-0 z-50 px-6 sm:px-12 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-brand-primary">
          <Anchor className="w-8 h-8 font-bold" />
          <span className="font-heading font-extrabold text-xl tracking-wider">PORTSYNC</span>
        </div>
        
        <nav className="hidden md:flex space-x-8 text-sm font-semibold text-shadow-navy">
          <Link to="/" className="text-brand-primary hover:text-brand-primary">Home</Link>
          <Link to="/login" className="hover:text-brand-primary transition-colors">Track Container</Link>
          <Link to="/login" className="hover:text-brand-primary transition-colors">Digital Yard</Link>
          <Link to="/login" className="hover:text-brand-primary transition-colors">Containers</Link>
          <a href="#features" className="hover:text-brand-primary transition-colors">About</a>
        </nav>

        <div>
          <Link
            to="/login"
            className="px-5 py-2.5 bg-brand-primary text-white text-sm font-bold rounded-lg hover:bg-brand-secondary shadow-md shadow-brand-primary/20 hover:shadow-brand-secondary/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Login
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-12 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: CTAs & Slogans */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-brand-primary/10 border border-brand-primary/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-brand-primary"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Port Operations Platform v2.0</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-tight">
              Find Every Container.<br />
              <span className="text-brand-primary">Move Smarter.</span>
            </h1>
            <p className="text-base sm:text-lg text-shadow-navy/80 max-w-lg leading-relaxed">
              PORTSYNC gives port operators a simple, visual, and highly reliable way to track, locate, and manage containers across the entire yard.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <Link
              to="/login"
              className="px-6 py-3.5 bg-brand-primary text-white font-bold rounded-lg hover:bg-brand-secondary shadow-lg shadow-brand-primary/30 flex items-center justify-center space-x-2 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <span>Track a Container</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="px-6 py-3.5 bg-white border border-ambient-grey hover:border-brand-primary text-shadow-navy font-bold rounded-lg flex items-center justify-center space-x-2 transition-all duration-200"
            >
              <span>Explore Digital Yard</span>
            </Link>
          </motion.div>

          {/* Core Info Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-3 gap-4 pt-4 border-t border-ambient-grey/40 max-w-md"
          >
            <div>
              <p className="font-heading font-bold text-2xl text-brand-primary">10s</p>
              <p className="text-xs text-shadow-navy/70">Average Search Time</p>
            </div>
            <div>
              <p className="font-heading font-bold text-2xl text-brand-primary">99.9%</p>
              <p className="text-xs text-shadow-navy/70">Tracking Accuracy</p>
            </div>
            <div>
              <p className="font-heading font-bold text-2xl text-brand-primary">3D Yard</p>
              <p className="text-xs text-shadow-navy/70">Real-time Layout</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Hero Visual Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative h-[420px] bg-white rounded-2xl border border-ambient-grey/40 shadow-xl overflow-hidden p-6 flex flex-col justify-between"
        >
          {/* Header Mockup */}
          <div className="flex items-center justify-between border-b border-ambient-grey/30 pb-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-red-400 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
              <span className="w-3 h-3 bg-green-400 rounded-full"></span>
            </div>
            <div className="text-[11px] font-bold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Simulation Preview
            </div>
          </div>

          {/* 3D Grid Mockup */}
          <div className="relative flex-1 my-6 flex items-center justify-center overflow-hidden">
            {/* Background Grid Roads */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-20 pointer-events-none">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border-[0.5px] border-shadow-navy"></div>
              ))}
            </div>

            {/* Cranes Representation */}
            <div className="absolute top-4 left-8 flex flex-col items-center">
              <div className="w-20 h-1 bg-ambient-grey rounded"></div>
              <div className="w-1 h-12 bg-ambient-grey"></div>
              <div className="w-3 h-6 border-x border-ambient-grey"></div>
            </div>
            <div className="absolute top-4 right-16 flex flex-col items-center">
              <div className="w-20 h-1 bg-ambient-grey rounded"></div>
              <div className="w-1 h-12 bg-ambient-grey"></div>
              <div className="w-3 h-6 border-x border-ambient-grey"></div>
            </div>

            {/* Floating Labels */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute top-8 left-4 bg-white/90 border border-ambient-grey/60 px-3 py-1 rounded-lg shadow-sm text-[10px] font-extrabold text-shadow-navy tracking-wider"
            >
              ⚡ LIVE TRACKING
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute bottom-8 left-1/4 bg-white/90 border border-ambient-grey/60 px-3 py-1 rounded-lg shadow-sm text-[10px] font-extrabold text-shadow-navy tracking-wider"
            >
              ⚓ DIGITAL YARD
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-12 right-6 bg-white/90 border border-ambient-grey/60 px-3 py-1 rounded-lg shadow-sm text-[10px] font-extrabold text-shadow-navy tracking-wider"
            >
              🔍 SMART SEARCH
            </motion.div>

            {/* Path visualization line */}
            <svg className="absolute w-full h-full pointer-events-none opacity-40">
              <motion.path
                d="M 50 200 L 150 200 L 150 120 L 250 120"
                fill="none"
                stroke="#1D49B4"
                strokeWidth="2"
                strokeDasharray="6 4"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -20 }}
                transition={{ repeat: Infinity, ease: "linear", duration: 2 }}
              />
            </svg>

            {/* Stacks representation */}
            <div className="flex space-x-4 items-end absolute bottom-6 right-6">
              {/* Stack 1 */}
              <div className="flex flex-col space-y-1">
                <div className="w-10 h-4 bg-shadow-navy/40 rounded-sm"></div>
                <div className="w-10 h-4 bg-shadow-navy/40 rounded-sm"></div>
              </div>
              {/* Stack 2: Highlighted stack */}
              <div className="flex flex-col space-y-1 items-center">
                {/* Highlight Pin */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="w-2.5 h-2.5 bg-brand-primary rounded-full mb-1 flex items-center justify-center ring-4 ring-accent-light/50"
                >
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                </motion.div>
                <div className="w-12 h-5 bg-brand-primary rounded-sm shadow-md shadow-brand-primary/30 flex items-center justify-center text-[8px] text-white font-bold ring-2 ring-accent-light">
                  PS-2026
                </div>
                <div className="w-12 h-5 bg-brand-secondary/70 rounded-sm"></div>
                <div className="w-12 h-5 bg-shadow-navy/30 rounded-sm"></div>
              </div>
              {/* Stack 3 */}
              <div className="flex flex-col space-y-1">
                <div className="w-10 h-4 bg-shadow-navy/20 rounded-sm"></div>
              </div>
            </div>

            {/* Overlay Info Card */}
            <div className="absolute left-6 bottom-6 w-44 bg-white/95 border border-brand-primary/20 rounded-lg p-3 shadow-md glass">
              <p className="text-[9px] font-bold text-brand-primary">CONTAINER IN YARD</p>
              <p className="text-xs font-extrabold text-text-primary mt-0.5">PS-2026-001245</p>
              <div className="mt-2 text-[9px] text-shadow-navy/70 space-y-0.5">
                <p>Location: Block B3 / R04 / S08</p>
                <p>Destination: Chennai</p>
                <p className="font-bold text-brand-secondary">Priority: HIGH</p>
              </div>
            </div>
          </div>

          {/* Yard Layout Footer */}
          <div className="flex justify-between items-center text-[10px] text-shadow-navy/50 font-bold border-t border-ambient-grey/30 pt-3">
            <span>Terminal Grid B-Row 4</span>
            <span>Yaw/Pitch: 45°</span>
          </div>
        </motion.div>
      </main>

      {/* Feature section */}
      <section id="features" className="bg-white border-y border-ambient-grey/40 py-16 px-6 sm:px-12">
        <div className="max-w-7xl w-full mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <h2 className="font-heading font-extrabold text-3xl text-text-primary">
              Core Yard Management Features
            </h2>
            <p className="text-sm text-shadow-navy/80">
              Simplify container operations. Reduce search times from hours to seconds with visual operational tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-bg/50 border border-ambient-grey/40 p-6 rounded-xl hover:border-brand-primary/30 transition-colors">
              <Search className="w-8 h-8 text-brand-primary mb-4" />
              <h3 className="font-heading font-bold text-lg text-text-primary mb-2">Smart Instant Search</h3>
              <p className="text-sm text-shadow-navy/80">
                Search containers by digital Tag Numbers or physical shipping numbers and retrieve complete status details instantly.
              </p>
            </div>
            
            <div className="bg-surface-bg/50 border border-ambient-grey/40 p-6 rounded-xl hover:border-brand-primary/30 transition-colors">
              <Map className="w-8 h-8 text-brand-primary mb-4" />
              <h3 className="font-heading font-bold text-lg text-text-primary mb-2">3D Digital Yard</h3>
              <p className="text-sm text-shadow-navy/80">
                Visualize exact stacks in a 3D digital model. The camera will automatically zoom in and focus on your selected container.
              </p>
            </div>

            <div className="bg-surface-bg/50 border border-ambient-grey/40 p-6 rounded-xl hover:border-brand-primary/30 transition-colors">
              <ShieldCheck className="w-8 h-8 text-brand-primary mb-4" />
              <h3 className="font-heading font-bold text-lg text-text-primary mb-2">Secure & Operator Ready</h3>
              <p className="text-sm text-shadow-navy/80">
                A simple interface designed for port operators. Protect container data, track histories, and register arrivals seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-surface-bg text-center text-xs text-shadow-navy/60 border-t border-ambient-grey/30">
        <p>© 2026 PortSync Technologies. Find Every Container. Move Smarter.</p>
      </footer>
    </div>
  );
};
export default LandingPage;
