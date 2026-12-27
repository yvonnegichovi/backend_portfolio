import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import Reveal from "@/components/Reveal";

const steps = [
    { title: "Define", body: "I ask a lot of questions, then write down the goal, the scope and what we’re leaving out." },
    { title: "De-risk", body: "Payments, messy data, unfamiliar integrations. I try the scary parts first, while changing course is cheap." },
    { title: "Build", body: "You get something you can click early, and it grows from there. No big reveal at the end." },
    { title: "Run", body: "I launch it, watch how people use it, and leave tests and notes for whoever comes next." },
];

const Process = () => {
    const list = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: list, offset: ["start 85%", "end 55%"] });

    return (
        <section id="process" className="section">
            <div className="shell">
                <Reveal>
                    <h2 className="section-title">How a project runs</h2>
                </Reveal>
                {/* The line runs down the steps on small screens and across them on large ones. */}
                <ol ref={list} className="relative mt-12 grid gap-10 md:mt-16 lg:grid-cols-4 lg:gap-8">
                    <span aria-hidden className="absolute bottom-0 left-[1.2rem] top-2 w-0.5 bg-border lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.2rem] lg:h-0.5 lg:w-auto" />
                    <motion.span
                        aria-hidden
                        className="absolute bottom-0 left-[1.2rem] top-2 w-0.5 origin-top bg-primary lg:hidden"
                        style={{ scaleY: scrollYProgress }}
                    />
                    <motion.span
                        aria-hidden
                        className="absolute left-0 right-0 top-[1.2rem] hidden h-0.5 origin-left bg-primary lg:block"
                        style={{ scaleX: scrollYProgress }}
                    />
                    {steps.map((s, i) => (
                        <li key={s.title} className="relative pl-16 lg:pl-0">
                            <span aria-hidden className="absolute left-0 grid h-10 w-10 place-items-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground ring-8 ring-background lg:static">
                                {i + 1}
                            </span>
                            <Reveal delay={i * 0.08} className="lg:mt-7">
                                <h3 className="pt-1 text-2xl font-bold">{s.title}</h3>
                                <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{s.body}</p>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default Process;
