import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { X, CheckCircle2, Expand } from 'lucide-react';
import ReactDOM from 'react-dom';

// --- Portal Component for Modal ---
const Portal = ({ children }: { children: React.ReactNode }) => {
    if (typeof window === 'undefined') return null;
    return ReactDOM.createPortal(children, document.body);
};

// --- SHINY BUTTON COMPONENT ---
// Replaces the previous "Pearl" button with a premium Shiny Button component.
// Includes a shimmering animated gradient overlay and "snake" border hover effect.
const ShinyButton = ({ text = "ENROLL NOW", onClick, className = "" }: { text?: string, onClick?: () => void, className?: string }) => {
    return (
        <motion.button
            onClick={onClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative group overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900 ${className}`}
        >
            {/* Gradient Border (Snake Effect) */}
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Button Content */}
            <span className="relative h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-8 py-3 text-sm font-medium text-white backdrop-blur-3xl inline-flex gap-2 border border-white/10 group-hover:border-transparent transition-colors">
                {text}
                {/* Shine Effect Overlay */}
                <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)] transition-all duration-1000 ease-in-out">
                    <div className="relative h-full w-8 bg-white/20" />
                </div>
            </span>
        </motion.button>
    );
};


// --- Types ---
interface BentoItem {
    title: string;
    items: string[];
    colSpan?: 1 | 2;
}

interface ExpandableProgramCardProps {
    title: string;
    subtitle: string;
    description: string;
    imageSrc: string;
    heroImageSrc?: string;
    bentoItems: BentoItem[];
}

const ExpandableProgramCard: React.FC<ExpandableProgramCardProps> = ({
    title,
    subtitle,
    description,
    imageSrc,
    heroImageSrc,
    bentoItems
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // 3D Tilt Logic (Mouse tracking)
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXRel = e.clientX - rect.left;
        const mouseYRel = e.clientY - rect.top;
        const xPct = (mouseXRel / width) - 0.5;
        const yPct = (mouseYRel / height) - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const handleEnroll = () => {
        // Close the modal first
        setIsExpanded(false);
        // After modal closes, scroll to contact form
        setTimeout(() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 300); // Small delay to allow modal close animation
    };

    // --- CRITICAL FIX: Scroll Lock ---
    // Strictly locks body and html scrolling when modal is open.
    useEffect(() => {
        if (isExpanded) {
            // Save current scroll position to prevent jump? 
            // For now, strict overflow hidden is the requirement.
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        };
    }, [isExpanded]);


    return (
        <>
            {/* Global Styles for Scrollbar Hiding in Modal (Optional) */}
            <style>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                @keyframes snake-spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>

            {/* =========================================================
                COLLAPSED CARD
                ========================================================= */}
            <motion.div
                ref={ref}
                className="relative min-w-[320px] w-[320px] md:w-[400px] h-[500px] flex-shrink-0 cursor-pointer group font-sans isolate"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => setIsExpanded(true)}
                style={{ perspective: 1000 }}
            >
                {/* SNAKE RAINBOW BORDER (Outer) - Requirement met */}
                <div className="absolute -inset-[2px] rounded-[28px] overflow-hidden z-0 pointer-events-none">
                    <div
                        className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0_320deg,#3B82F6_340deg,#a855f7_355deg,#ec4899_360deg)] opacity-80 will-change-transform blur-[1px]"
                        style={{ animation: 'snake-spin 5s linear infinite' }}
                    />
                </div>

                {/* MAIN CARD BODY */}
                <motion.div
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                        transform: "translateZ(0)" // Force GPU rasterization for border-radius fix
                    }}
                    className="relative w-full h-full bg-[#0A0F1C] border border-white/10 rounded-3xl shadow-xl overflow-hidden will-change-transform"
                >
                    {/* Background Image Layer (Scales on hover) */}
                    <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl">
                        <motion.img
                            src={imageSrc}
                            alt={title}
                            className="w-full h-full object-cover opacity-50 transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] via-[#0A0F1C]/70 to-transparent" />
                    </div>

                    {/* Content Layer */}
                    <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end transition-transform duration-500 ease-out group-hover:-translate-y-2">
                        <div className="mb-4">
                            <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
                                Comprehensive
                            </span>
                            <h3 className="text-3xl font-bold text-white mb-2 leading-tight drop-shadow-lg">{title}</h3>
                            <p className="text-blue-100/70 text-sm line-clamp-2">{subtitle}</p>
                        </div>

                        <div className="flex items-center gap-2 text-white/50 text-xs font-medium uppercase tracking-widest group-hover:text-blue-400 transition-colors">
                            <Expand size={14} />
                            <span>Tap to Expand</span>
                        </div>
                    </div>

                    {/* Gloss Overlay (subtle, on hover) */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/10 pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
            </motion.div>

            {/* =========================================================
                EXPANDED MODAL
                ========================================================= */}
            <Portal>
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 overscroll-contain"
                        >
                            {/* Backdrop */}
                            <motion.div
                                className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                                onClick={() => setIsExpanded(false)}
                            />

                            {/* Modal Card */}
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0, y: 30 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0, y: 30 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="relative w-full max-w-5xl max-h-[90vh] bg-[#0A0F1C] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col will-change-transform"
                                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
                            >
                                {/* Header */}
                                <div className="p-6 md:p-8 flex items-start justify-between border-b border-white/5 bg-white/[0.02] shrink-0">
                                    <div className="flex-1">
                                        <div className="text-blue-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Program Overview</div>
                                        <h2 className="text-2xl md:text-3xl lg:text-4xl text-white font-bold leading-tight">{title}</h2>
                                        <p className="text-white/60 mt-2 max-w-xl text-sm md:text-base">{description}</p>
                                    </div>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}
                                        className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 transition-colors shrink-0 ml-4 touch-manipulation"
                                    >
                                        <X size={22} />
                                    </button>
                                </div>

                                {/* Scrollable Content */}
                                <div
                                    className="flex-1 overflow-y-auto p-6 md:p-8 overscroll-contain no-scrollbar"
                                    data-lenis-prevent="true"
                                    style={{ WebkitOverflowScrolling: 'touch' }} // Smooth scroll on iOS
                                >
                                    {/* HERO IMAGE */}
                                    {heroImageSrc && (
                                        <div className="mb-8 aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-lg relative">
                                            <img
                                                src={heroImageSrc}
                                                alt={`${title} Visual`}
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Gradient overlay for text legibility if needed */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C]/50 to-transparent" />
                                        </div>
                                    )}

                                    {/* BENTO GRID */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                                        {bentoItems.map((item, idx) => (
                                            <div
                                                key={idx}
                                                className={`bg-white/[0.03] border border-white/5 rounded-2xl p-5 md:p-6 hover:bg-white/[0.05] transition-colors ${item.colSpan === 2 ? 'sm:col-span-2' : ''}`}
                                            >
                                                <h4 className="text-base md:text-lg font-semibold text-white mb-4 border-b border-white/5 pb-2">{item.title}</h4>
                                                <ul className="space-y-2.5">
                                                    {item.items.map((subItem, sIdx) => (
                                                        <li key={sIdx} className="flex items-start gap-2 text-sm text-white/70">
                                                            <CheckCircle2 size={15} className="text-blue-500 shrink-0 mt-0.5" />
                                                            <span>{subItem}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Sticky Footer (CENTERED SHINY BUTTON) */}
                                <div className="p-6 md:p-8 border-t border-white/5 bg-[#0A0F1C]/95 backdrop-blur-md shrink-0 flex justify-center w-full">
                                    <ShinyButton
                                        text="ENROLL NOW"
                                        onClick={handleEnroll}
                                        className="w-[90%] md:w-auto md:min-w-[280px]"
                                    />
                                </div>

                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Portal>
        </>
    );
};

export default ExpandableProgramCard;
