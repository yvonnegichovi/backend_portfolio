import type { Project } from "@/data/projects";

/** A project's picture: its live site, or the question at its centre when there's no site to show. */
const Preview = ({ project, className = "", eager = false }: { project: Project; className?: string; eager?: boolean }) => (
    <div className={`aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-ink [container-type:inline-size] ${className}`}>
        {project.image ? (
            <img
                src={project.image.src}
                alt={project.image.alt}
                width={1280}
                height={800}
                loading={eager ? "eager" : "lazy"}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
        ) : (
            <div className="grid h-full place-content-center gap-[3cqw] text-white" aria-hidden>
                <p className="font-mono text-[6.5cqw]">
                    <span className="text-ink-muted">GET </span>/tasks/
                </p>
                <p className="font-display text-[11cqw] font-bold leading-none text-accent">Whose?</p>
            </div>
        )}
    </div>
);

export default Preview;
