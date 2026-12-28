import { ArrowRight } from "lucide-react";
import RoleSwitcher from "@/components/RoleSwitcher";
import SystemMap from "@/components/SystemMap";

const Hero = () => (
    <section id="hero" className="pb-10 pt-28 lg:pt-32">
        <div className="shell grid items-center gap-12 lg:min-h-[calc(100vh-13rem)] lg:grid-cols-[1.1fr_1fr]">
            <div>
                <h1 className="text-[min(2.75rem,12.5vw)] font-extrabold leading-[1.02] sm:text-6xl lg:text-[clamp(3.75rem,6.4vw,10rem)]">
                    One engineer for the{" "}
                    <RoleSwitcher />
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
