import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "stack", label: "Stack" },
    { id: "process", label: "Process" },
    { id: "experience", label: "Experience" },
];

/** Floating bar: slips away while reading down, returns on the way up. */
const Header = () => {
    const { scrollY, scrollYProgress } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const [current, setCurrent] = useState("");

    useMotionValueEvent(scrollY, "change", (y) => {
        const before = scrollY.getPrevious() ?? 0;
        if (Math.abs(y - before) > 4) setHidden(y > before && y > 300);
    });

    useEffect(() => {
        const spy = new IntersectionObserver(
            (entries) => entries.forEach((e) => {
                if (e.isIntersecting) setCurrent(e.target.id);
            }),
            { rootMargin: "-45% 0px -50% 0px" },
        );
        document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
        return () => spy.disconnect();
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <>
            <a href="#main" className="btn btn-solid fixed left-4 top-4 z-[70] -translate-y-24 focus:translate-y-0">
                Skip to content
            </a>
            <motion.div
                aria-hidden
                className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-primary"
                style={{ scaleX: scrollYProgress }}
            />
            <header
                className={`fixed inset-x-0 top-0 z-50 pt-3.5 transition-transform duration-300 focus-within:translate-y-0 motion-reduce:transition-none ${
                    hidden && !open ? "-translate-y-[120%]" : ""
                }`}
            >
                <div className="shell"><div className="rounded-[2rem] border border-border bg-card shadow-[0_10px_30px_-18px_hsl(var(--ink)/0.5)]">
                    <div className="flex h-16 items-center justify-between gap-4 pl-6 pr-2">
                        <Link to="/" className="whitespace-nowrap py-2 font-display text-xl font-bold tracking-tight">
                            Yvonne Gichovi
                        </Link>
                        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
                            {links.map((l) => (
                                <Link
                                    key={l.id}
                                    to={`/#${l.id}`}
                                    aria-current={current === l.id ? "location" : undefined}
                                    className={`relative rounded-full px-4 py-2 font-medium transition-colors hover:text-primary ${
                                        current === l.id ? "text-primary" : "text-foreground"
                                    }`}
                                >
                                    {l.label}
                                    {current === l.id && (
                                        <motion.span
                                            layoutId="nav-dot"
                                            className="absolute bottom-0 left-1/2 -ml-[3px] h-1.5 w-1.5 rounded-full bg-primary"
                                        />
                                    )}
                                </Link>
                            ))}
                        </nav>
                        <div className="flex items-center gap-1">
                            <Link to="/#contact" className="btn btn-solid hidden sm:inline-flex">Let’s talk</Link>
                            <button
                                type="button"
                                className="grid h-12 w-12 place-items-center rounded-full hover:bg-secondary lg:hidden"
                                aria-expanded={open}
                                aria-controls="mobile-nav"
                                aria-label={open ? "Close menu" : "Open menu"}
                                onClick={() => setOpen((v) => !v)}
                            >
                                {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                    {open && (
                        <nav id="mobile-nav" aria-label="Main" className="flex flex-col border-t border-border p-3 lg:hidden">
                            {[...links, { id: "contact", label: "Let’s talk" }].map((l) => (
                                <Link
                                    key={l.id}
                                    to={`/#${l.id}`}
                                    onClick={() => setOpen(false)}
                                    className="rounded-2xl px-4 py-3 text-lg font-medium hover:bg-secondary"
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </nav>
                    )}
                </div></div>
            </header>
        </>
    );
};

export default Header;
