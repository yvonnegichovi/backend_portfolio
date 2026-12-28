import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import BreakTheShop from "@/components/BreakTheShop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Preview from "@/components/Preview";
import ReadTheReceipt from "@/components/ReadTheReceipt";
import RequestPath from "@/components/RequestPath";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";
import WhoseTasks from "@/components/WhoseTasks";
import NotFound from "@/pages/NotFound";

const row = "grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16";

const CaseStudy = () => {
    const { slug } = useParams();
    const index = projects.findIndex((p) => p.slug === slug);
    const p = projects[index];

    useEffect(() => {
        if (!p) return;
        const before = document.title;
        document.title = `${p.name} | Yvonne Gichovi`;
        return () => { document.title = before; };
    }, [p]);

    if (!p) return <NotFound />;
    const next = projects[(index + 1) % projects.length];

    return (
        <MotionConfig reducedMotion="user">
            <Header />
            <main id="main" key={p.slug} className="bg-background">
                <div className="shell pt-32 lg:pt-40">
                    <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
                        <div>
                            <p className="text-xl font-semibold text-primary">{p.name}</p>
                            <h1 className="mt-3 max-w-[16ch] text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[clamp(3.5rem,5.2vw,7.5rem)]">{p.headline}</h1>
                            <p className="mt-7 max-w-3xl text-xl leading-relaxed text-muted-foreground 2xl:text-2xl 2xl:leading-relaxed">{p.intro}</p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                {p.links.map((l, i) => (
                                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={`btn ${i ? "btn-line" : "btn-solid"}`}>
                                        {l.label} <ArrowUpRight className="h-5 w-5" aria-hidden />
                                    </a>
                                ))}
                            </div>
                        </div>
                        <Preview project={p} eager className="w-full max-w-xs sm:max-w-md lg:max-w-none" />
                    </div>
                    <dl className="mt-10 grid gap-x-10 gap-y-4 border-t-2 border-foreground pt-6 text-lg md:grid-cols-[1fr_auto_2fr] lg:mt-14">
                        {[["Role", p.role], ["When", p.when], ["Built with", p.stack]].map(([k, v]) => (
                            <div key={k}>
                                <dt className="font-semibold">{k}</dt>
                                <dd className="text-muted-foreground">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <section className="section">
                    <div className={`shell ${row}`}>
                        <Reveal><h2 className="section-title">The problem</h2></Reveal>
                        <Reveal className="max-w-3xl space-y-6 text-xl leading-relaxed 2xl:text-2xl 2xl:leading-relaxed">
                            {p.problem.map((t) => <p key={t}>{t}</p>)}
                        </Reveal>
                    </div>
                </section>

                {p.covers && (
                    <section className="shell pb-20 md:pb-[110px]">
                        <Reveal className="max-w-3xl">
                            <h2 className="section-title">{p.covers.title}</h2>
                            <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{p.covers.intro}</p>
                        </Reveal>
                        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
                            {p.covers.groups.map((g, i) => (
                                <Reveal key={g.name} delay={i * 0.08}>
                                    <h3 className="border-b-2 border-foreground pb-4 text-2xl font-bold text-primary">{g.name}</h3>
                                    <dl className="divide-y divide-border">
                                        {g.items.map((item) => (
                                            <div key={item.title} className="py-5">
                                                <dt className="text-lg font-semibold">{item.title}</dt>
                                                <dd className="mt-1 leading-relaxed text-muted-foreground">{item.body}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </Reveal>
                            ))}
                        </div>
                    </section>
                )}
                {p.slug === "district-dashboard" && <ReadTheReceipt />}
                {p.slug === "district-shop" && <BreakTheShop />}
                {p.slug === "pulsecontrol" && <WhoseTasks />}

                <RequestPath title={p.pathTitle} path={p.path} />

                <section className="section">
                    <div className="shell">
                        <Reveal><h2 className="section-title">Decisions I’d make again</h2></Reveal>
                        <ul className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-3 lg:gap-12">
                            {p.decisions.map((d, i) => (
                                <li key={d.title} className="border-t-2 border-foreground pt-6">
                                    <Reveal delay={i * 0.08}>
                                        <h3 className="text-2xl font-bold leading-tight">{d.title}</h3>
                                        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{d.body}</p>
                                    </Reveal>
                                </li>
                            ))}
                        </ul>
                        {p.results && (
                            <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 rounded-3xl bg-secondary p-6 sm:p-10 xl:grid-cols-4">
                                {p.results.map((r) => (
                                    <div key={r.label} className="flex flex-col-reverse justify-end">
                                        <dt className="text-muted-foreground sm:text-lg">{r.label}</dt>
                                        <dd className="font-display text-xl font-bold text-primary min-[380px]:text-2xl sm:text-4xl">{r.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                        <div className={`${row} mt-16 md:mt-24`}>
                            <Reveal><h2 className="text-3xl font-bold md:text-4xl">My part in it</h2></Reveal>
                            <Reveal><p className="max-w-3xl text-xl leading-relaxed text-muted-foreground">{p.part}</p></Reveal>
                        </div>
                    </div>
                </section>

                <Link to={`/work/${next.slug}`} className="group block bg-secondary outline-none focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-ring">
                    <div className="shell section grid items-center gap-8 md:grid-cols-[3fr_2fr] md:gap-10 lg:gap-16">
                        <div>
                            <p className="text-xl font-semibold text-primary">Next: {next.name}</p>
                            <p className="mt-3 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl 2xl:text-7xl">{next.headline}</p>
                            <span className="mt-7 inline-flex items-center gap-2 text-lg font-semibold text-primary">
                                Keep reading
                                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                            </span>
                        </div>
                        <Preview project={next} className="w-full max-w-xs sm:max-w-sm md:max-w-none" />
                    </div>
                </Link>

                <div className="bg-ink text-white">
                    <div className="shell section flex flex-wrap items-center justify-between gap-8">
                        <p className="text-balance font-display text-3xl font-bold md:text-4xl">Need something like this?</p>
                        <Link to="/#contact" className="btn bg-accent text-accent-foreground hover:bg-white">Let’s talk</Link>
                    </div>
                </div>
            </main>
            <Footer />
        </MotionConfig>
    );
};

export default CaseStudy;
