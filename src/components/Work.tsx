import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Preview from "@/components/Preview";
import Reveal from "@/components/Reveal";
import { LAYERS, projects } from "@/data/projects";

const Work = () => (
    <section id="work" className="section">
        <div className="shell">
            <Reveal className="max-w-3xl">
                <h2 className="section-title">Five things I’ve built</h2>
                <p className="mt-5 text-xl leading-relaxed text-muted-foreground">
                    Each one has a story: what was going wrong, what I chose, and why. They take
                    about two minutes to read.
                </p>
            </Reveal>

            <ul className="mt-14 space-y-16 md:mt-20 md:space-y-20 lg:space-y-24">
                {projects.map((p, i) => {
                    const layers = LAYERS.filter((l) => p.path.some((s) => s.layer === l));
                    return (
                        <li key={p.slug}>
                            <Reveal>
                                <Link
                                    to={`/work/${p.slug}`}
                                    className={`group grid items-center gap-6 rounded-3xl outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring md:gap-10 lg:gap-16 ${
                                        i % 2 ? "md:grid-cols-[3fr_2fr]" : "md:grid-cols-[2fr_3fr]"
                                    }`}
                                >
                                    <Preview project={p} className={`w-full max-w-xs sm:max-w-sm md:max-w-none ${i % 2 ? "md:order-2" : ""}`} />
                                    <div>
                                        <p className="text-lg font-semibold text-primary">{p.name}</p>
                                        <h3 className="mt-2 text-3xl font-bold leading-[1.08] md:text-4xl 2xl:text-5xl">{p.headline}</h3>
                                        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground 2xl:text-xl">{p.hook}</p>
                                        <p className="mt-5"><span className="font-semibold">{p.role}.</span> <span className="text-muted-foreground">{layers.join(", ")}</span></p>
                                        <span className="mt-7 inline-flex items-center gap-2 font-semibold text-primary underline decoration-primary/30 decoration-2 underline-offset-8 group-hover:decoration-primary">
                                            Read the story
                                            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                                        </span>
                                    </div>
                                </Link>
                            </Reveal>
                        </li>
                    );
                })}
            </ul>
        </div>
    </section>
);

export default Work;
