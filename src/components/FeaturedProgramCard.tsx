import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import {
    X,
    Zap,
    Presentation,
    BrainCircuit,
    Wrench,
    BarChart,
    Award,
    Target,
    CheckCircle2,
    ChevronRight,
    Sparkles,
    ArrowRight,
    Lightbulb,
    ShieldCheck,
    Layers,
    Rocket,
    MessageSquare,
    Cpu
} from 'lucide-react';
// import NeuralCapsule from './canvas/NeuralCapsule';
import TiltedCard from './ui/TiltedCard';

/* =============================================================================
  UTILS
  =============================================================================
*/
function cn(...classes) {
    return classes.filter(Boolean).join(" ");
}

/* =============================================================================
  STYLES (Injected for Pearl Button)
  =============================================================================
*/
const Styles = () => (
    <style>{`
    :root {
      --color-1: 0 100% 63%;
      --color-2: 270 100% 63%;
      --color-3: 210 100% 63%;
      --color-4: 195 100% 63%;
      --color-5: 90 100% 63%;
    }
    
    /* Rainbow Animation */
    @keyframes rainbow {
      0% { background-position: 0%; }
      100% { background-position: 200%; }
    }
    .animate-rainbow {
      animation: rainbow 2s infinite linear;
    }

    /* Pearl Button Styles */
    .pearl-button {
      --white: #ffe7ff;
      --bg: #080808;
      --radius: 100px;
      outline: none;
      cursor: pointer;
      border: 0;
      position: relative;
      border-radius: var(--radius);
      background-color: var(--bg);
      transition: all 0.2s ease;
      box-shadow:
        inset 0 0.3rem 0.9rem rgba(255, 255, 255, 0.3),
        inset 0 -0.1rem 0.3rem rgba(0, 0, 0, 0.7),
        inset 0 -0.4rem 0.9rem rgba(255, 255, 255, 0.5),
        0 3rem 3rem rgba(0, 0, 0, 0.3),
        0 1rem 1rem -0.6rem rgba(0, 0, 0, 0.8);
    }

    .pearl-button .wrap {
      font-size: 16px; 
      font-weight: 600; 
      color: rgba(255, 255, 255, 0.9);
      padding: 18px 40px; 
      border-radius: inherit;
      position: relative;
      overflow: hidden;
    }

    .pearl-button .wrap p span:nth-child(2) {
      display: none;
    }

    .pearl-button:hover .wrap p span:nth-child(1) {
      display: none;
    }

    .pearl-button:hover .wrap p span:nth-child(2) {
      display: inline-block;
    }

    .pearl-button .wrap p {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin: 0;
      transition: all 0.4s ease;
      transform: translateY(2%);
      mask-image: linear-gradient(to bottom, white 40%, transparent);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    /* Golden Flare Hover Effect 
      Increased text-shadow radius and opacity for a stronger "hovering" glow
    */
    .pearl-button.golden-hover:hover .wrap p {
      color: #ffffff;
      text-shadow: 
        0 0 10px rgba(255, 215, 0, 0.8),    /* Inner bright gold */
        0 0 25px rgba(255, 200, 0, 0.6),    /* Mid warm glow */
        0 0 50px rgba(255, 180, 0, 0.4);    /* Outer ambient flare */
    }

    .pearl-button .wrap::before,
    .pearl-button .wrap::after {
      content: "";
      position: absolute;
      transition: all 0.3s ease;
    }

    .pearl-button .wrap::before {
      left: -15%;
      right: -15%;
      bottom: 25%;
      top: -100%;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.12);
    }

    .pearl-button .wrap::after {
      left: 6%;
      right: 6%;
      top: 12%;
      bottom: 40%;
      border-radius: 22px 22px 0 0;
      box-shadow: inset 0 10px 8px -10px rgba(255, 255, 255, 0.8);
      background: linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.3) 0%,
        rgba(0, 0, 0, 0) 50%,
        rgba(0, 0, 0, 0) 100%
      );
    }

    .pearl-button:hover {
      box-shadow:
        inset 0 0.3rem 0.5rem rgba(255, 255, 255, 0.4),
        inset 0 -0.1rem 0.3rem rgba(0, 0, 0, 0.7),
        inset 0 -0.4rem 0.9rem rgba(255, 255, 255, 0.7),
        0 3rem 3rem rgba(0, 0, 0, 0.3),
        0 1rem 1rem -0.6rem rgba(0, 0, 0, 0.8);
    }

    .pearl-button:hover .wrap::before {
      transform: translateY(-5%);
    }

    .pearl-button:hover .wrap::after {
      opacity: 0.4;
      transform: translateY(5%);
    }

    .pearl-button:hover .wrap p {
      transform: translateY(-4%);
    }

    .pearl-button:active {
      transform: translateY(4px);
      box-shadow:
        inset 0 0.3rem 0.5rem rgba(255, 255, 255, 0.5),
        inset 0 -0.1rem 0.3rem rgba(0, 0, 0, 0.8),
        inset 0 -0.4rem 0.9rem rgba(255, 255, 255, 0.4),
        0 3rem 3rem rgba(0, 0, 0, 0.3),
        0 1rem 1rem -0.6rem rgba(0, 0, 0, 0.8);
    }
  `}</style>
);

/* =============================================================================
  PEARL BUTTON COMPONENT (Reusable)
  =============================================================================
*/
function PearlButton({ text, onClick, className, withRainbow = false }) {
    return (
        <div className={cn("relative inline-block group p-[2px]", className)}>
            {/* Rainbow Snake Border 
         - Replaced inset logic with padding + absolute masking
         - This creates a perfect 2px border container
      */}
            {withRainbow && (
                <div className="absolute inset-0 rounded-[100px] overflow-hidden z-0 pointer-events-none">
                    <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0_300deg,#ff4545_310deg,#3457ff_335deg,#a534ff_360deg)] animate-[spin_4s_linear_infinite] opacity-100 will-change-transform" />
                </div>
            )}

            {/* The Button Itself 
          - Added m-[1px] margin to create the gap for the border if rainbow is active 
          - or simpler: just let the parent padding handle the stroke width
      */}
            <button
                className={cn("pearl-button relative z-10 w-full h-full", withRainbow && "golden-hover")}
                onClick={onClick}
            >
                <div className="wrap">
                    <p>
                        <span>✧</span>
                        <span>✦</span>
                        {text}
                    </p>
                </div>
            </button>
        </div>
    );
}

/* =============================================================================
  DATA
  =============================================================================
*/

const PROGRAM_DATA = {
    badge: "Flagship Program",
    title: "Future-Ready Career Capsule",
    subtitle: "The ultimate executive transformation for the AI era.",
    tagline: "Corporate Confidence • Executive Presence • Generative AI",
    pillars: [
        {
            id: 1,
            icon: "presentation",
            title: "Executive Presence",
            label: "Confidence",
            color: "from-purple-500 to-indigo-500",
            details: [
                "Command rooms with natural authority",
                "Master high-stakes communication",
                "Build a personal brand that precedes you"
            ]
        },
        {
            id: 2,
            icon: "brain",
            title: "Generative AI",
            label: "Innovation",
            color: "from-blue-500 to-cyan-500",
            details: [
                "Prompt engineering mastery",
                "Automate 40% of daily workflows",
                "AI-driven decision making frameworks"
            ]
        },
        {
            id: 3,
            icon: "wrench",
            title: "Smart Tools",
            label: "Efficiency",
            color: "from-emerald-500 to-teal-500",
            details: [
                "Productivity stack optimization",
                "Data analysis without spreadsheets",
                "Workflow automation architecture"
            ]
        }
    ],
    modules: [
        { number: "01", icon: BrainCircuit, title: "GenAI Foundations", desc: "Understanding the landscape of modern intelligence." },
        { number: "02", icon: MessageSquare, title: "Prompt Engineering", desc: "The new language of leadership communication." },
        { number: "03", icon: Zap, title: "Productivity Velocity", desc: "Speed as a competitive edge in daily tasks." },
        { number: "04", icon: Wrench, title: "Industry Specialize", desc: "Applied AI in your specific business field." },
        { number: "05", icon: Lightbulb, title: "Strategic Thinking", desc: "Using AI as a thought partner for decisions." },
        { number: "06", icon: ShieldCheck, title: "Ethics & Safety", desc: "Navigating privacy, bias, and corporate risk." },
        { number: "07", icon: Layers, title: "Workflow Integration", desc: "Building your personal AI operating system." },
        { number: "08", icon: Rocket, title: "Capstone Project", desc: "Real-world implementation & certification." }
    ]
};

const ICON_MAP = {
    presentation: Presentation,
    brain: BrainCircuit,
    wrench: Wrench,
    "bar-chart": BarChart,
    target: Target,
    award: Award
};

/* =============================================================================
  UTILITIES & SUB-COMPONENTS
  =============================================================================
*/

const Portal = ({ children }) => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted) return null;
    return createPortal(children, document.body);
};

// --- Creative Roadmap Component ---
const Roadmap = ({ modules }) => {
    return (
        <div className="relative py-12 px-4 md:px-0">
            {/* Central Glowing Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 md:-ml-0.5 bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0" />

            <div className="space-y-12 md:space-y-0">
                {modules.map((mod, index) => {
                    const isEven = index % 2 === 0;
                    const Icon = mod.icon;

                    return (
                        <div key={index} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                            {/* Content Card */}
                            <div className="ml-20 md:ml-0 w-full md:w-[45%]">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white/[0.03] border border-white/10 p-6 rounded-2xl hover:bg-white/[0.06] hover:border-blue-500/30 transition-all duration-300 group"
                                >
                                    <div className="flex items-center gap-4 mb-3">
                                        <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
                                            <Icon size={20} />
                                        </div>
                                        <span className="text-xs font-mono text-blue-500/50 font-bold tracking-widest">{mod.number}</span>
                                    </div>
                                    <h4 className="text-white font-medium text-lg mb-2">{mod.title}</h4>
                                    <p className="text-white/50 text-sm leading-relaxed">{mod.desc}</p>
                                </motion.div>
                            </div>

                            {/* Center Node */}
                            <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-[#0A0F1C] border-2 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10">
                                <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
                            </div>

                            {/* Spacer for opposite side */}
                            <div className="hidden md:block w-[45%]" />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

/* =============================================================================
  MAIN COMPONENT
  =============================================================================
*/

const FeaturedProgramCard = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const containerRef = useRef(null);

    // --- Premium Subtle Physics ---
    const x = useMotionValue(0.5);
    const y = useMotionValue(0.5);

    const mouseX = useSpring(x, { stiffness: 100, damping: 30 });
    const mouseY = useSpring(y, { stiffness: 100, damping: 30 });

    // Subtle tilt (max 2 degrees)
    const rotateX = useTransform(mouseY, [0, 1], [1.5, -1.5]);
    const rotateY = useTransform(mouseX, [0, 1], [-1.5, 1.5]);

    // Dynamic Sheen Gradient Position
    const sheenX = useTransform(mouseX, [0, 1], ["0%", "100%"]);
    const sheenY = useTransform(mouseY, [0, 1], ["0%", "100%"]);

    const handleMouseMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const xPct = (e.clientX - rect.left) / rect.width;
        const yPct = (e.clientY - rect.top) / rect.height;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0.5);
        y.set(0.5);
    };

    const handleEnroll = (e) => {
        e.stopPropagation();
        setIsExpanded(false);
        // After modal closes, scroll to contact form
        setTimeout(() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 300); // Small delay to allow modal close animation
    };

    useEffect(() => {
        if (isExpanded) {
            document.body.style.overflow = 'hidden';
            // Also prevent touchmove on body for mobile devices if needed
            // document.body.style.position = 'fixed'; 
            // document.body.style.width = '100%';
        } else {
            document.body.style.overflow = 'unset';
            // document.body.style.position = 'static';
        }
        return () => {
            document.body.style.overflow = 'unset';
            // document.body.style.position = 'static';
        };
    }, [isExpanded]);

    return (
        <>
            <Styles />
            <div className="w-full max-w-6xl mx-auto my-24 px-6 perspective-2000">
                <motion.div
                    ref={containerRef}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    className="relative w-full min-h-[600px] rounded-[32px] group flex flex-col"
                >
                    {/* ===========================================================
              1. TRAVELING LIGHT BORDER LAYER
              =========================================================== */}
                    <div className="absolute -inset-[3px] rounded-[35px] overflow-hidden z-0">
                        {/* The Rotating Light Gradient */}
                        <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0_320deg,#3B82F6_360deg)] animate-[spin_5s_linear_infinite] opacity-100 will-change-transform blur-md" />
                    </div>

                    {/* ===========================================================
              2. MAIN BACKGROUND LAYER
              =========================================================== */}
                    <div className="absolute inset-[1px] bg-[#050A14] rounded-[32px] overflow-hidden z-0">
                        {/* Deep Ambient Glows */}
                        <div className="absolute top-[-20%] left-[20%] w-[60%] h-[60%] bg-indigo-600/20 blur-[120px] rounded-full mix-blend-screen" />
                        <div className="absolute bottom-[-10%] right-[10%] w-[40%] h-[50%] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />

                        {/* Noise Texture */}
                        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
                    </div>

                    {/* ===========================================================
              3. CONTENT LAYER (Glassmorphism & Interactions)
              =========================================================== */}
                    <div className="relative flex-grow w-full rounded-[32px] overflow-hidden z-10 grid grid-cols-1 lg:grid-cols-12 border border-white/5 bg-white/[0.02] backdrop-blur-[2px]">

                        {/* Sheen Overlay */}
                        <motion.div
                            style={{
                                background: useTransform(
                                    [sheenX, sheenY],
                                    ([sx, sy]) => `radial-gradient(circle at ${sx} ${sy}, rgba(255,255,255,0.06) 0%, transparent 50%)`
                                )
                            }}
                            className="absolute inset-0 pointer-events-none z-0"
                        />

                        {/* --- LEFT SIDE: TEXT & ACTIONS (Col span 7) --- */}
                        <div className="lg:col-span-7 p-8 md:p-14 flex flex-col justify-between relative z-20">

                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] shadow-inner backdrop-blur-md mb-8">
                                    <Sparkles size={14} className="text-blue-400 fill-blue-400/20" />
                                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-100/80">
                                        {PROGRAM_DATA.badge}
                                    </span>
                                </div>

                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/70 tracking-tight leading-[1.1] mb-6 drop-shadow-xl">
                                    {PROGRAM_DATA.title}
                                </h2>
                                <p className="text-lg text-blue-200/60 font-light leading-relaxed tracking-wide max-w-xl">
                                    {PROGRAM_DATA.subtitle}
                                </p>
                            </div>

                            {/* Pillars Row */}
                            <div className="grid grid-cols-3 gap-4 mt-12 mb-12">
                                {PROGRAM_DATA.pillars.map((pillar) => {
                                    const Icon = ICON_MAP[pillar.icon];
                                    return (
                                        <div key={pillar.id} className="flex flex-col items-center text-center gap-3 group cursor-default">
                                            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${pillar.color} bg-opacity-10 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                                <Icon size={20} className="text-white" />
                                            </div>
                                            <span className="text-xs font-medium text-white/50 uppercase tracking-wider">{pillar.label}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Actions - ENTER CAPSULE BUTTON (No Rainbow) */}
                            <div className="flex flex-wrap gap-4">
                                <PearlButton
                                    text="ENTER CAPSULE"
                                    className="w-full md:w-auto"
                                    onClick={() => { setIsExpanded(true); }}
                                />
                            </div>
                        </div>

                        {/* --- RIGHT SIDE: VISUAL GRAPHIC (Col span 5) --- */}
                        <div className="hidden lg:flex lg:col-span-5 relative items-center justify-center overflow-hidden rounded-r-[32px] bg-gradient-to-br from-indigo-500/5 to-purple-500/5">
                            <TiltedCard imageSrc="/programs/capsule-tilted.jpg" />
                        </div>

                    </div>
                </motion.div>
            </div>

            {/* =========================================================================
          EXPANDED MODAL LAYOUT
          =========================================================================
      */}
            <Portal>
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[9999] flex items-center justify-center"
                        >
                            {/* Darker, Blurrier Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-[#020408]/90 backdrop-blur-[30px]"
                                onClick={() => setIsExpanded(false)}
                            />

                            {/* Modal Card */}
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="relative w-[95vw] h-[90vh] max-w-6xl bg-[#0A0F1C] rounded-[32px] overflow-hidden shadow-2xl border border-white/10 flex flex-col"
                            >
                                {/* Header Section */}
                                <div className="relative shrink-0 p-8 md:p-10 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                                    <div className="flex-1"></div>
                                    <div className="text-center">
                                        <div className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
                                            Career Capsule
                                        </div>
                                        <h2 className="text-3xl text-white font-medium tracking-tight">Program Overview</h2>
                                    </div>
                                    <div className="flex-1 flex justify-end">
                                        <button
                                            onClick={() => setIsExpanded(false)}
                                            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 transition-colors"
                                        >
                                            <X size={20} />
                                        </button>
                                    </div>
                                </div>

                                {/* Content */}
                                <div
                                    className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10"
                                    data-lenis-prevent="true"
                                >
                                    <div className="max-w-4xl mx-auto">

                                        {/* Intro & Hero Image */}
                                        <div className="text-center mb-16 space-y-8">
                                            <div>
                                                <h3 className="text-2xl md:text-3xl text-white font-light mb-4">
                                                    Don't just adapt to AI. <span className="text-blue-400 font-medium">Lead with it.</span>
                                                </h3>
                                                <p className="text-white/60 leading-relaxed max-w-2xl mx-auto">
                                                    This isn't a coding bootcamp. It's an executive upgrade. We combine behavioral psychology with cutting-edge prompt engineering to transform how you work, think, and lead.
                                                </p>
                                            </div>

                                            {/* HERO VISUAL IN MODAL - PROFESSIONAL CORPORATE */}
                                            <div className="w-full h-[300px] rounded-3xl overflow-hidden relative border border-white/10 group">
                                                <img
                                                    src="/programs/flagship-hero.jpg"
                                                    alt="Future-Ready Career Capsule"
                                                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-in-out"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] to-transparent" />
                                            </div>
                                        </div>

                                        {/* Creative Roadmap Visualization */}
                                        <div className="mb-20">
                                            <div className="flex items-center justify-center mb-10">
                                                <span className="px-4 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest">
                                                    Curriculum Roadmap
                                                </span>
                                            </div>

                                            <Roadmap modules={PROGRAM_DATA.modules} />
                                        </div>

                                        {/* CLOSING VISUAL - CERTIFICATION METAPHOR */}
                                        <div className="mb-12 relative p-8 rounded-3xl bg-gradient-to-br from-blue-900/20 to-purple-900/10 border border-white/5 text-center overflow-hidden">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
                                            <div className="relative z-10 flex flex-col items-center gap-4">
                                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-500/20 border border-yellow-500/30 flex items-center justify-center mb-2">
                                                    <Award size={32} className="text-yellow-400 drop-shadow-lg" />
                                                </div>
                                                <h4 className="text-2xl text-white font-medium">Certification of Mastery</h4>
                                                <p className="text-white/60 max-w-md text-sm">
                                                    Upon completion, receive a globally recognized credential validating your advanced executive AI capabilities.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Stats Block (Moved below visual) */}
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                            {PROGRAM_DATA.pillars.map((pillar, i) => (
                                                <div key={i} className="col-span-2 md:col-span-1 bg-[#0F1629] border border-white/5 rounded-2xl p-6 text-center">
                                                    <div className={`w-10 h-10 mx-auto rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-3`}>
                                                        {React.createElement(ICON_MAP[pillar.icon], { size: 18, className: "text-white" })}
                                                    </div>
                                                    <h4 className="text-white font-medium mb-1">{pillar.title}</h4>
                                                    <p className="text-xs text-white/40">{pillar.label}</p>
                                                </div>
                                            ))}
                                            <div className="col-span-2 md:col-span-1 bg-white/[0.03] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
                                                <div className="text-3xl font-bold text-white mb-1">8</div>
                                                <div className="text-xs text-white/50 uppercase tracking-widest">Modules</div>
                                            </div>
                                        </div>

                                    </div>

                                    {/* Bottom Pad */}
                                    <div className="h-24" />
                                </div>

                                {/* Sticky Footer - CENTERED LAYOUT */}
                                <div className="shrink-0 p-6 border-t border-white/5 bg-[#0A0F1C]/90 backdrop-blur-md">
                                    <div className="max-w-xl mx-auto flex flex-col items-center justify-center gap-4">

                                        {/* Centered Text */}
                                        <div className="text-white/80 font-medium text-sm text-center">
                                            Next Cohort Starting Soon
                                        </div>

                                        {/* ENROLL NOW BUTTON WITH RAINBOW EFFECT */}
                                        <PearlButton
                                            text="ENROLL NOW"
                                            withRainbow={true}
                                            className="min-w-[260px]"
                                            onClick={handleEnroll}
                                        />

                                    </div>
                                </div>

                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Portal>

            <style>{`
        .custom-scrollbar {
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE and Edge */
        }
        .custom-scrollbar::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
        }
      `}</style>
        </>
    );
};

export default FeaturedProgramCard;
