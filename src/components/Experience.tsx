import Reveal from "@/components/Reveal";
import { CVButton } from "@/components/CVModal";

const jobs = [
    {
        role: "Co-Founder & Backend Software Engineer",
        org: "SuiviParcel",
        dates: "Feb 2025 – Present",
        summary: "Took the platform from concept to production and led a 12-member team across time zones. We shipped the MVP ahead of schedule, and thousands of people now use it.",
    },
    {
        role: "Full Stack Engineer · District Technology & Innovation Chair",
        org: "Rotaract District 9216, Kenya, Ethiopia & Eritrea",
        dates: "Feb 2026 – Present",
        summary: "I look after the district’s technology for about 78 clubs: I built the website and the shop, and co-develop the dashboard that 600+ people use.",
    },
    {
        role: "Full-Stack Software Engineer (Freelance)",
        org: "Upwork",
        dates: "Jul 2024 – Present",
        summary: "I take international clients from requirements to a deployed product. The work has included multi-language sites, secure sign-in and systems for several organisations at once.",
    },
    {
        role: "Backend Software Engineering Intern",
        org: "HNG",
        dates: "Jul 2024 – Feb 2025",
        summary: "Built REST APIs with FastAPI and Express.js, made data retrieval 20% faster, and cut deployment time by 40% with automated pipelines.",
    },
];

const Experience = () => (
    <section id="experience" className="section bg-secondary">
        <div className="shell">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="section-title">Experience</h2>
                <CVButton variant="ghost" className="btn btn-line h-auto rounded-full px-6 text-base" label="Read my CV" />
            </Reveal>
            <ol className="mt-12 border-t border-foreground/20">
                {jobs.map((job) => (
                    <li key={job.org} className="border-b border-foreground/20">
                        <Reveal className="grid gap-3 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                            <div>
                                <h3 className="text-xl font-bold leading-snug">{job.role}</h3>
                                <p className="mt-1 font-semibold text-primary">{job.org}</p>
                                <p className="mt-1 text-muted-foreground">{job.dates}</p>
                            </div>
                            <p className="text-lg leading-relaxed text-muted-foreground">{job.summary}</p>
                        </Reveal>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

export default Experience;
