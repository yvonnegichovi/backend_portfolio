import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WHOLE = "whole product";
const PARTS = [
    { text: WHOLE, size: "1em" },
    { text: "frontend", size: "1em" },
    { text: "backend", size: "1em" },
    { text: "database", size: "1em" },
    { text: "payments", size: "1em" },
    { text: "machine learning", size: "0.8em" },
];

const RoleSwitcher = () => {
    const still = useReducedMotion();
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (still || paused) return;
        const id = setTimeout(() => setIndex((i) => (i + 1) % PARTS.length), index === 0 ? 3200 : 1900);
        return () => clearTimeout(id);
    }, [index, still, paused]);

    const part = PARTS[still ? 0 : index];

    return (
        <>
            <span className="sr-only">{WHOLE}</span>
            <span
                aria-hidden
                data-switcher
                className="block h-[1.2em] whitespace-nowrap text-primary"
                onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
                onPointerLeave={() => setPaused(false)}
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={part.text}
                        className="relative inline-block"
                        style={{ fontSize: part.size }}
                        initial={{ opacity: 0, y: "0.35em" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-0.35em" }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                    >
                        {part.text}
                        <svg viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                            <path
                                d="M3 10 C 70 2, 190 2, 297 8"
                                pathLength={1}
                                fill="none"
                                strokeWidth={5}
                                strokeLinecap="round"
                                className="draw stroke-accent"
                                style={{ "--draw-delay": "0.15s" } as React.CSSProperties}
                            />
                        </svg>
                    </motion.span>
                </AnimatePresence>
            </span>
        </>
    );
};

export default RoleSwitcher;
