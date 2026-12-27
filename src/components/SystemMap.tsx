import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";

/* A product drawn as an elastic web. Pull any part and the rest responds. */

type Part = {
    id: string;
    name: string;
    note: string;
    x: number;
    y: number;
    r: number;
    label: "left" | "right" | "above" | "below";
};

const PARTS: Part[] = [
    { id: "ui", name: "Interface", note: "Quick, even on a slow phone.", x: 120, y: 80, r: 17, label: "above" },
    { id: "auth", name: "Access", note: "Permissions enforced on the server.", x: 455, y: 90, r: 12, label: "above" },
    { id: "api", name: "API", note: "Documented, versioned, predictable.", x: 290, y: 185, r: 23, label: "above" },
    { id: "cache", name: "Cache", note: "Repeat questions never reach the database.", x: 95, y: 270, r: 12, label: "below" },
    { id: "queue", name: "Job queue", note: "Slow work happens out of sight.", x: 455, y: 275, r: 14, label: "below" },
    { id: "db", name: "Database", note: "Indexed for the queries you actually run.", x: 270, y: 365, r: 21, label: "right" },
    { id: "pay", name: "Payments", note: "M‑Pesa and Stripe, late payments included.", x: 105, y: 440, r: 13, label: "below" },
    { id: "model", name: "ML model", note: "Measured against a baseline, with a fallback.", x: 440, y: 435, r: 22, label: "below" },
    { id: "deploy", name: "Delivery", note: "Tested, then shipped by a pipeline.", x: 275, y: 510, r: 14, label: "below" },
];

const at = (id: string) => PARTS.findIndex((p) => p.id === id);
const LINKS = (
    [
        ["ui", "api"], ["ui", "auth"], ["auth", "api"], ["ui", "cache"], ["cache", "api"],
        ["api", "queue"], ["api", "db"], ["cache", "db"], ["queue", "model"], ["db", "model"],
        ["db", "pay"], ["cache", "pay"], ["pay", "deploy"], ["db", "deploy"], ["model", "deploy"],
    ] as const
).map(([a, b]) => [at(a), at(b)] as const);

// One request's journey: from the screen, through the model, and back.
const JOURNEY = ["ui", "api", "queue", "model", "db", "api", "ui"].map(at);
const LEG_MS = 850;
const REST_MS = 1600;
const TRIP_MS = (JOURNEY.length - 1) * LEG_MS;

const labelPlace = (p: Part) => {
    if (p.label === "left") return { x: -p.r - 10, y: 7, textAnchor: "end" as const };
    if (p.label === "right") return { x: p.r + 10, y: 7, textAnchor: "start" as const };
    return { x: 0, y: p.label === "above" ? -p.r - 12 : p.r + 25, textAnchor: "middle" as const };
};

const SystemMap = ({ className = "" }: { className?: string }) => {
    const still = useReducedMotion();
    const [active, setActive] = useState(at("model"));
    const svg = useRef<SVGSVGElement>(null);
    const nodes = useRef<(SVGGElement | null)[]>([]);
    const lines = useRef<(SVGLineElement | null)[]>([]);
    const pulse = useRef<SVGCircleElement>(null);
    const held = useRef<{ node: number; x: number; y: number } | null>(null);

    useEffect(() => {
        const el = svg.current;
        if (!el) return;
        const x = PARTS.map((p) => p.x);
        const y = PARTS.map((p) => p.y);
        const vx = PARTS.map(() => 0);
        const vy = PARTS.map(() => 0);
        let frame = 0;
        let start = 0;

        const step = (now: number) => {
            start ||= now;
            const grip = held.current;

            for (const [a, b] of LINKS) {
                // Links pull each end towards the other's displacement.
                const dx = x[b] - PARTS[b].x - (x[a] - PARTS[a].x);
                const dy = y[b] - PARTS[b].y - (y[a] - PARTS[a].y);
                vx[a] += dx * 0.02;
                vy[a] += dy * 0.02;
                vx[b] -= dx * 0.02;
                vy[b] -= dy * 0.02;
            }

            PARTS.forEach((p, i) => {
                if (grip?.node === i) {
                    x[i] = grip.x;
                    y[i] = grip.y;
                    vx[i] = vy[i] = 0;
                } else {
                    vx[i] = (vx[i] + (p.x - x[i]) * 0.025) * 0.9;
                    vy[i] = (vy[i] + (p.y - y[i]) * 0.025) * 0.9;
                    x[i] += vx[i];
                    y[i] += vy[i];
                }
                nodes.current[i]?.setAttribute("transform", `translate(${x[i].toFixed(1)} ${y[i].toFixed(1)})`);
            });

            LINKS.forEach(([a, b], k) => {
                const line = lines.current[k];
                line?.setAttribute("x1", x[a].toFixed(1));
                line?.setAttribute("y1", y[a].toFixed(1));
                line?.setAttribute("x2", x[b].toFixed(1));
                line?.setAttribute("y2", y[b].toFixed(1));
            });

            const dot = pulse.current;
            if (dot && !still) {
                const t = (now - start) % (TRIP_MS + REST_MS) - REST_MS;
                if (t < 0) {
                    dot.setAttribute("opacity", "0");
                } else {
                    const leg = Math.min(JOURNEY.length - 2, Math.floor(t / LEG_MS));
                    const raw = Math.min(1, t / LEG_MS - leg);
                    const e = raw * raw * (3 - 2 * raw);
                    const [a, b] = [JOURNEY[leg], JOURNEY[leg + 1]];
                    dot.setAttribute("opacity", "1");
                    dot.setAttribute("cx", (x[a] + (x[b] - x[a]) * e).toFixed(1));
                    dot.setAttribute("cy", (y[a] + (y[b] - y[a]) * e).toFixed(1));
                }
            }
            frame = requestAnimationFrame(step);
        };

        // Only spend frames while the map is on screen.
        const seen = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting) frame = requestAnimationFrame(step);
        });
        seen.observe(el);
        return () => {
            seen.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [still]);

    const follow = (e: PointerEvent, node: number) => {
        const matrix = svg.current?.getScreenCTM();
        if (!matrix) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
        held.current = { node, x: Math.min(545, Math.max(25, p.x)), y: Math.min(535, Math.max(25, p.y)) };
    };

    const onKey = (e: KeyboardEvent, i: number) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        setActive(i);
    };

    return (
        <figure className={className}>
            <svg
                ref={svg}
                viewBox="0 20 570 545"
                className="w-full select-none overflow-visible"
                role="group"
                aria-label="Map of a product's parts and how they connect"
            >
                {LINKS.map(([a, b], k) => (
                    <line
                        key={`${a}-${b}`}
                        ref={(el) => { lines.current[k] = el; }}
                        x1={PARTS[a].x}
                        y1={PARTS[a].y}
                        x2={PARTS[b].x}
                        y2={PARTS[b].y}
                        pathLength={1}
                        className={`draw transition-[stroke] duration-300 ${
                            a === active || b === active ? "stroke-primary" : "stroke-primary/30"
                        }`}
                        style={{ "--draw-delay": `${0.2 + k * 0.05}s` } as React.CSSProperties}
                        strokeWidth={2}
                    />
                ))}
                <circle ref={pulse} r={6} opacity={0} className="fill-accent stroke-foreground" strokeWidth={1.5} />
                {PARTS.map((p, i) => (
                    <g
                        key={p.id}
                        ref={(el) => { nodes.current[i] = el; }}
                        transform={`translate(${p.x} ${p.y})`}
                        role="button"
                        tabIndex={0}
                        aria-pressed={i === active}
                        aria-label={p.name}
                        className="group cursor-grab touch-none outline-none active:cursor-grabbing"
                        onPointerEnter={(e) => { if (e.pointerType === "mouse" && !held.current) setActive(i); }}
                        onPointerDown={(e) => {
                            e.currentTarget.setPointerCapture(e.pointerId);
                            setActive(i);
                            follow(e, i);
                        }}
                        onPointerMove={(e) => { if (held.current?.node === i) follow(e, i); }}
                        onPointerUp={() => { held.current = null; }}
                        onPointerCancel={() => { held.current = null; }}
                        onFocus={() => setActive(i)}
                        onKeyDown={(e) => onKey(e, i)}
                    >
                        <circle r={Math.max(30, p.r + 8)} fill="transparent" />
                        <circle
                            r={p.r + 7}
                            fill="none"
                            strokeWidth={2}
                            className={`transition-opacity duration-200 group-focus-visible:stroke-foreground ${
                                i === active ? "stroke-primary/50 opacity-100" : "stroke-primary/50 opacity-0 group-focus-visible:opacity-100"
                            }`}
                        />
                        <circle
                            r={p.r}
                            className={p.id === "model" ? "fill-accent stroke-foreground" : "fill-primary"}
                            strokeWidth={p.id === "model" ? 2 : 0}
                        />
                        <text
                            {...labelPlace(p)}
                            className="fill-foreground stroke-background font-display text-[21px] font-bold"
                            strokeWidth={6}
                            strokeLinejoin="round"
                            paintOrder="stroke"
                        >
                            {p.name}
                        </text>
                    </g>
                ))}
            </svg>
            <p className="mt-3 text-center text-sm font-medium text-primary">Pull any part.</p>
            <figcaption className="mx-auto mt-2 min-h-[3.25rem] max-w-md text-center text-muted-foreground sm:min-h-0" aria-live="polite">
                <strong className="font-semibold text-foreground">{PARTS[active].name}.</strong> {PARTS[active].note}
            </figcaption>
        </figure>
    );
};

export default SystemMap;
