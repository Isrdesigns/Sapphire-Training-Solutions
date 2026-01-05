
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltedCardProps {
    imageSrc?: string;
    altText?: string;
    containerClassName?: string;
}

const TiltedCard: React.FC<TiltedCardProps> = ({
    imageSrc = "/lovable-uploads/cb6c7757-2ba6-4d75-9379-00ed412e6065.png",
    altText = "Professional Executive",
    containerClassName = ""
}) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 50, damping: 20 });
    const mouseY = useSpring(y, { stiffness: 50, damping: 20 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseXFromCenter = e.clientX - rect.left - width / 2;
        const mouseYFromCenter = e.clientY - rect.top - height / 2;

        const xPct = mouseXFromCenter / width;
        const yPct = mouseYFromCenter / height;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            className={`relative w-full h-[500px] flex items-center justify-center perspective-1000 ${containerClassName}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
        >
            <motion.div
                style={{
                    rotateX: rotateX,
                    rotateY: rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="relative w-[320px] h-[450px] bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl shadow-2xl backdrop-blur-md overflow-hidden"
            >
                {/* Glossy reflection/Highlight */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none z-20 mix-blend-overlay" />

                {/* Image Layer */}
                <div
                    className="absolute inset-2 rounded-2xl overflow-hidden z-10 bg-black"
                    style={{ transform: "translateZ(20px)" }}
                >
                    <img
                        src={imageSrc}
                        alt={altText}
                        className="w-full h-full object-cover opacity-90 hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-transparent to-transparent opacity-60" />
                </div>

                {/* Floating Badge Element */}
                <div
                    className="absolute bottom-8 left-6 z-30 px-4 py-2 bg-blue-600/20 backdrop-blur-md border border-blue-400/30 rounded-full"
                    style={{ transform: "translateZ(50px)" }}
                >
                    <span className="text-blue-100 text-xs font-bold tracking-widest uppercase">Executive Ready</span>
                </div>

            </motion.div>
        </motion.div>
    );
};

export default TiltedCard;
