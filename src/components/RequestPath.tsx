import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { LAYERS, type Project } from "@/data/projects";

/** One request's trip through the product. The stack on the left lights up the layer being read. */
const RequestPath = ({ title, path }: { title: string; path: Project["path"] }) => {
    const list = useRef<HTMLOListElement>(null);
    const [active, setActive] = useState(0);
    const { scrollYProgress } = useScroll({ target: list, offset: ["start 55%", "end 55%"] });

    useEffect(() => {
        const spy = new IntersectionObserver(
            (entries) => entries.forEach((e) => {
                if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
            }),
            { rootMargin: "-50% 0px -45% 0px" },
        );
        list.current?.querySelectorAll("[data-step]").forEach((el) => spy.observe(el));
        return () => spy.disconnect();
    }, [path]);

    return (
        <section className="section bg-ink text-white">
            <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <h2 className="section-title">{title}</h2>
                    <ul aria-hidden className="mt-10 hidden max-w-xs space-y-2 lg:block">
                        {LAYERS.map((l) => {
                            const on = path[active]?.layer === l;
                            const used = path.some((s) => s.layer === l);
                            return (
                                <li
                                    key={l}
                                    className={`rounded-xl border px-5 py-3 font-semibold transition-[transform,background-color,color] duration-300 motion-reduce:transition-none ${
                                        on
                                            ? "translate-x-3 border-accent bg-accent text-accent-foreground"
                                            : used ? "border-ink-line bg-ink-raised" : "border-dashed border-ink-line text-ink-muted/60"
                                    }`}
                                >
                                    {l}
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <ol ref={list} className="relative space-y-12 pl-10 md:space-y-20 md:pl-16">
                    <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-0.5 bg-ink-line" />
                    <motion.span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-0.5 origin-top bg-accent" style={{ scaleY: scrollYProgress }} />
                    {path.map((s, i) => (
                        <li key={s.title} data-step={i} className="relative">
                            <span
                                aria-hidden
                                className={`absolute -left-10 top-2 h-4 w-4 rounded-full ring-4 ring-ink transition-colors duration-300 md:-left-16 ${i <= active ? "bg-accent" : "bg-ink-line"}`}
                            />
                            <p className="font-semibold text-accent">{s.layer}</p>
                            <h3 className="mt-1 text-2xl font-bold md:text-3xl">{s.title}</h3>
                            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-muted 2xl:text-xl">{s.body}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default RequestPath;
