import React from 'react';
import { cn } from '@/lib/utils';

interface FlipCardProps {
    title: string;
    src: string;
    description: string;
    children?: React.ReactNode;
    className?: string;
}

const FlipCard: React.FC<FlipCardProps> = ({
    title,
    src,
    description,
    children,
    className,
}) => {
    return (
        <div className={cn("group w-full max-w-md h-[500px] perspective-1000", className)}>
            <div className="relative w-full h-full transition-all duration-600 transform-style-3d group-hover:rotate-y-180">
                {/* Front Face */}
                <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-xl bg-white">
                    <div className="h-3/5 w-full overflow-hidden">
                        <img
                            src={src}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                    </div>
                    <div className="p-6 h-2/5 flex flex-col justify-center bg-white">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
                        <p className="text-gray-600">{description}</p>
                        <div className="mt-4 text-sapphire font-semibold text-sm flex items-center">
                            Hover for details <span className="ml-2">→</span>
                        </div>
                    </div>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-900 to-blue-900 text-white p-8 flex flex-col">
                    <h3 className="text-2xl font-bold mb-4 text-blue-300">{title}</h3>
                    <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar text-sm leading-relaxed space-y-4">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FlipCard;
