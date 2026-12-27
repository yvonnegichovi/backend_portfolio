import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";
import type { Slug } from "@/data/pages";
import type { Layer } from "@/data/projects";

const layers: { layer: Layer; body: string; tools: string; proof: { text: string; slug: Slug }[] }[] = [
    {
        layer: "Interface",
        body: "I design and build the screens, and I care about how they feel on an ordinary phone.",
        tools: "React, Next.js, TypeScript, Tailwind CSS, Framer Motion",
        proof: [
            { text: "An elastic map of a whole district", slug: "district-website" },
            { text: "Checkout with no account needed", slug: "district-shop" },
        ],
    },
    {
        layer: "API",
        body: "Clear endpoints that check who’s asking, refuse bad input and come with documentation.",
        tools: "Python, Django, FastAPI, Node.js, WebSockets, OpenAPI",
        proof: [
            { text: "Deliveries closed by a one-time code", slug: "suiviparcel" },
            { text: "Many organisations, one codebase", slug: "pulsecontrol" },
        ],
    },
    {
        layer: "Data",
        body: "Schemas that survive new features, and queries that stay fast when the table gets big.",
        tools: "PostgreSQL, PostGIS, Redis, Supabase, MySQL",
        proof: [
            { text: "A checkout you can try to break", slug: "district-shop" },
            { text: "Finding the nearest rider", slug: "suiviparcel" },
        ],
    },
    {
        layer: "Background jobs",
        body: "Emails, PDFs, reminders and reports that happen without making anyone wait.",
        tools: "Celery, Redis, pg_cron, scheduled functions",
        proof: [
            { text: "100,000+ messages and reports a month", slug: "suiviparcel" },
            { text: "72 invoices corrected in one run", slug: "district-dashboard" },
        ],
    },
    {
        layer: "Machine learning",
        body: "I start from the decision someone has to make, find the simplest model that helps, and plan for the day it’s wrong.",
        tools: "Python, OCR, model APIs, evaluation",
        proof: [{ text: "Reading payment receipts", slug: "district-dashboard" }],
    },
    {
        layer: "Delivery",
        body: "Tests, pipelines and environments, so releasing on a Friday isn’t a dare.",
        tools: "Docker, GitHub Actions, Azure, AWS, Vercel, Pytest, Vitest",
        proof: [
            { text: "177 backend tests in the open", slug: "pulsecontrol" },
            { text: "A sitemap built with every release", slug: "district-website" },
        ],
    },
];

const Stack = () => (
    <section id="stack" className="section bg-ink text-white">
        <div className="shell">
            <Reveal className="max-w-3xl">
                <h2 className="section-title">What “full stack” means when I say it</h2>
                <p className="mt-5 text-xl leading-relaxed text-ink-muted">
                    Six layers. For each one, here’s what I do and where you can see it.
                </p>
            </Reveal>

            <ul className="mt-14 border-t border-ink-line">
                {layers.map((l) => (
                    <li key={l.layer} className="border-b border-ink-line">
                        <Reveal className="grid gap-5 py-9 lg:grid-cols-[1fr_1.5fr_1fr] lg:gap-14">
                            <h3 className={`text-3xl font-bold 2xl:text-4xl ${l.layer === "Machine learning" ? "text-accent" : ""}`}>{l.layer}</h3>
                            <div>
                                <p className="text-xl leading-relaxed">{l.body}</p>
                                <p className="mt-3 text-ink-muted">{l.tools}</p>
                            </div>
                            <ul className="space-y-1">
                                {l.proof.map((p) => (
                                    <li key={p.text}>
                                        <Link to={`/work/${p.slug}`} className="inline-block py-2 font-semibold underline decoration-accent/60 decoration-2 underline-offset-4 hover:decoration-accent">
                                            {p.text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Stack;
