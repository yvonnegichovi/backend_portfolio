import { useEffect, useReducer, useState, type ReactNode } from "react";
import { ATTACKS, BUYERS, PRICE, can, start, step, type Action, type Buyer } from "@/lib/shopSim";

const STEP_MS = 2600;
const kes = (n: number) => `KES ${n.toLocaleString("en")}`;

/** One of the three tables behind a checkout. A row flashes when it changes. */
const Table = ({ name, rule, heads, empty, children }: { name: string; rule: string; heads: string[]; empty?: string; children: ReactNode }) => (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-left">
            <caption className="border-b border-border px-4 py-3 text-left">
                <span className="font-mono font-semibold">{name}</span>
                <span className="block text-muted-foreground">{rule}</span>
            </caption>
            <thead>
                <tr>{heads.map((h) => <th key={h} scope="col" className="px-4 pb-1 pt-3 text-sm font-semibold text-muted-foreground">{h}</th>)}</tr>
            </thead>
            <tbody className="[&_td]:px-4 [&_td]:py-2">
                {children}
                {empty && <tr><td colSpan={heads.length} className="text-muted-foreground">{empty}</td></tr>}
            </tbody>
        </table>
    </div>
);

const BreakTheShop = () => {
    const [shop, act] = useReducer(step, start);
    const [run, setRun] = useState<{ attack: number; next: number } | null>(null);
    const [picked, setPicked] = useState<number | null>(null);

    // Plays an attack one step at a time, slowly enough to read.
    useEffect(() => {
        if (!run) return;
        const { script } = ATTACKS[run.attack];
        const timer = setTimeout(() => {
            act(script[run.next]);
            setRun(run.next + 1 < script.length ? { ...run, next: run.next + 1 } : null);
        }, run.next === 0 ? 350 : STEP_MS);
        return () => clearTimeout(timer);
    }, [run]);

    const attack = (i: number) => {
        act({ type: "reset" });
        setPicked(i);
        setRun({ attack: i, next: 0 });
    };
    const reset = () => {
        act({ type: "reset" });
        setPicked(null);
        setRun(null);
    };
    const play = (a: Action) => {
        setPicked(null);
        act(a);
    };

    const button = (label: string, a: Action) => (
        <button
            key={label}
            type="button"
            disabled={Boolean(run) || !can(shop, a)}
            onClick={() => play(a)}
            className="min-h-11 rounded-full border border-foreground/30 px-4 py-2 font-medium transition-colors enabled:hover:border-foreground enabled:hover:bg-foreground enabled:hover:text-background disabled:border-border disabled:text-muted-foreground/70"
        >
            {label}
        </button>
    );

    const says = (b: Buyer) => {
        const status = shop.orders.find((o) => o.buyer === b)?.status;
        if (status === "PAID") return "Paid, waiting for a shirt";
        if (status === "PENDING") return "Has 30 minutes to pay";
        if (status === "EXPIRED") return "Ran out of time";
        return shop.refused.includes(b) ? "Told it’s sold out" : "Looking at the shirt";
    };

    return (
        <section aria-labelledby="break-it" className="section bg-secondary">
            <div className="shell">
                <div className="max-w-3xl">
                    <h2 id="break-it" className="section-title">Try to break it</h2>
                    <p className="mt-5 text-xl leading-relaxed text-muted-foreground">
                        These are the shop’s real rules, running on made-up orders. Four of these
                        attacks fail. One gets through, and I left it that way.
                    </p>
                </div>

                <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-[1fr_2.2fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
                    <div className="grid items-center gap-3 rounded-3xl bg-ink p-5 text-white sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8 lg:col-start-2 lg:min-h-[13rem]">
                        <p className="flex items-baseline gap-3 sm:block sm:text-center">
                            <span
                                key={shop.stock}
                                className={`flash-text block font-display text-5xl sm:w-[1.6em] font-extrabold sm:text-8xl ${shop.stock < 0 ? "text-[hsl(350_100%_74%)]" : "text-accent"}`}
                            >
                                {shop.stock < 0 ? `\u2212${-shop.stock}` : shop.stock}
                            </span>
                            <span className="text-ink-muted">in stock</span>
                        </p>
                        <div role="status" className="min-h-[12.5rem] sm:min-h-[8rem] sm:content-center">
                            <p className="font-display text-2xl font-bold sm:text-3xl">{shop.message.title}</p>
                            <p className="mt-2 leading-relaxed text-ink-muted sm:text-lg">{shop.message.body}</p>
                        </div>
                    </div>
                    <ul className="flex flex-wrap gap-2 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block lg:space-y-3">
                        {ATTACKS.map((a, i) => (
                            <li key={a.name}>
                                <button
                                    type="button"
                                    aria-pressed={picked === i}
                                    onClick={() => attack(i)}
                                    className={`min-h-11 rounded-full border px-4 py-2 text-left transition-colors lg:w-full lg:rounded-2xl lg:px-5 lg:py-4 ${
                                        picked === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"
                                    }`}
                                >
                                    <span className="block font-semibold lg:text-lg">{a.name}</span>
                                    <span className={`hidden lg:block ${picked === i ? "text-primary-foreground/85" : "text-muted-foreground"}`}>{a.hint}</span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="min-w-0 space-y-5 lg:col-start-2">
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-[1fr_1.2fr_1.5fr] sm:max-xl:[&>*:last-child]:col-span-2">
                            <Table name="products" rule="Locked during checkout" heads={["item", "stock"]}>
                                <tr key={shop.stock} className="flash-row"><td>T{"\u2011"}shirt</td><td className={shop.stock < 0 ? "font-bold text-destructive" : ""}>{shop.stock}</td></tr>
                            </Table>
                            <Table name="orders" rule="Saved with the stock" heads={["number", "status"]} empty={shop.orders.length ? undefined : "No orders yet"}>
                                {shop.orders.map((o) => (
                                    <tr key={o.buyer + o.status} className="flash-row"><td>{BUYERS[o.buyer].order}</td><td>{o.status}</td></tr>
                                ))}
                            </Table>
                            <Table name="payments" rule="Each receipt is unique" heads={["receipt", "amount", "result"]} empty={shop.payments.length ? undefined : "No payments yet"}>
                                {shop.payments.map((p) => (
                                    <tr key={p.reference} className="flash-row"><td>{p.reference}</td><td className="whitespace-nowrap">{kes(p.amount)}</td><td>{p.note}</td></tr>
                                ))}
                            </Table>
                        </div>

                        <div className="rounded-3xl border border-border bg-background p-5 sm:p-7">
                            <h3 className="text-xl font-bold">Or play both buyers</h3>
                            <div className="mt-4 grid gap-6 md:grid-cols-2">
                                {(Object.keys(BUYERS) as Buyer[]).map((b) => (
                                    <div key={b} role="group" aria-label={BUYERS[b].name}>
                                        <p><span className="font-semibold">{BUYERS[b].name}.</span> <span className="text-muted-foreground">{says(b)}</span></p>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {button("Order", { type: "order", buyer: b })}
                                            {button(`Pay ${kes(PRICE)}`, { type: "pay", buyer: b })}
                                            {button("Pay half", { type: "payHalf", buyer: b })}
                                            {button("Resend payment", { type: "resend", buyer: b })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-5">
                                {button("Let 30 minutes pass", { type: "wait" })}
                                <button type="button" onClick={reset} className="link min-h-11 px-4">Start over</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BreakTheShop;
