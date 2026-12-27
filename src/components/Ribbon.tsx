const stack = ["React", "Next.js", "TypeScript", "Python", "Django", "FastAPI", "PostgreSQL", "PostGIS", "Redis", "Celery", "Machine learning", "Docker", "Azure", "AWS", "GitHub Actions"];

const Ribbon = () => (
    <div className="overflow-hidden py-6">
        <div className="marquee -mx-4 -rotate-1 bg-primary py-4 text-primary-foreground">
            <p className="sr-only">Technologies: {stack.join(", ")}</p>
            <div className="marquee-track" aria-hidden>
                {[0, 1].map((copy) => (
                    <ul key={copy} className="flex shrink-0">
                        {stack.map((tech) => (
                            <li key={tech} className="flex items-center whitespace-nowrap font-display text-2xl font-semibold">
                                {tech}
                                <span className="mx-6 h-2 w-2 rotate-45 bg-accent" />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    </div>
);

export default Ribbon;
