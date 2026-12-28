import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";

const BackToTop = () => {
    const { scrollY, scrollYProgress } = useScroll();
    const [shown, setShown] = useState(() => window.scrollY > 300);

    useMotionValueEvent(scrollY, "change", (y) => setShown(y > 300));

    return (
        <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0 })}
            className={`group fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-card text-primary shadow-[0_10px_30px_-10px_hsl(var(--ink)/0.6)] outline-none transition-[opacity,transform,visibility] duration-300 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none lg:bottom-6 lg:right-8 ${
                shown ? "" : "invisible translate-y-4 opacity-0"
            }`}
        >
            <svg aria-hidden viewBox="0 0 56 56" fill="none" strokeWidth={4} className="absolute inset-0 -rotate-90">
                <circle cx={28} cy={28} r={25} className="stroke-border" />
                <motion.circle data-progress cx={28} cy={28} r={25} className="stroke-primary" style={{ pathLength: scrollYProgress }} />
            </svg>
            <ArrowUp aria-hidden className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none" />
        </button>
    );
};

export default BackToTop;
