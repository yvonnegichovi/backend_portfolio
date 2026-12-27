import { ArrowRight } from "lucide-react";
import SystemMap from "@/components/SystemMap";

const Hero = () => (
    <section id="hero" className="pb-10 pt-28 lg:pt-32">
        <div className="shell grid items-center gap-12 lg:min-h-[calc(100vh-13rem)] lg:grid-cols-[1.1fr_1fr]">
            <div>
                <h1 className="text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[clamp(3.75rem,6.6vw,10rem)]">
                    One engineer for the{" "}
                    <span className="relative inline-block whitespace-nowrap text-primary">
                        whole product
                        <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                            <path
                                d="M3 10 C 70 2, 190 2, 297 8"
                                pathLength={1}
                                fill="none"
                                strokeWidth={5}
                                strokeLinecap="round"
                                className="draw stroke-accent"
                                style={{ "--draw-delay": "0.7s" } as React.CSSProperties}
                            />
                        </svg>
                    </span>
                </h1>
                <p className="mt-8 max-w-xl text-xl 2xl:max-w-2xl 2xl:text-2xl leading-relaxed text-muted-foreground">
                    I’m Yvonne Gichovi, a full-stack software engineer in Nairobi. I take products
                    from first sketch to production: the screens, the API, the data, and the
                    machine learning when it helps.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                    <a href="#contact" className="btn btn-solid">
                        Let’s talk <ArrowRight className="h-5 w-5" aria-hidden />
                    </a>
                    <a href="#work" className="btn btn-line">See the work</a>
                </div>
            </div>
            <SystemMap className="mx-auto w-full max-w-[34rem] lg:max-w-[min(100%,calc((100vh-15rem)*1.05))]" />
        </div>
    </section>
);

export default Hero;
