import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ArrowRight } from "lucide-react";
import { findFigures, readFirst, readNow, readWithBalances } from "@/lib/receiptRules";

type Receipt = {
    currency: string;
    invoice: number;
    before: (text: string, invoice: number) => number | null;
    options: (number | null)[];
    paper: ReactNode;
    text: string;
    title: string;
    body: string;
};

const receipts: Receipt[] = [
    {
        currency: "ETB",
        invoice: 12000,
        before: readFirst,
        options: [80, 12000, 12092],
        paper: (
            <>
                <p className="text-xl font-bold">Transfer complete</p>
                <p>Service Charge of ETB80.00 and VAT (15%) of ETB12.00 were applied.</p>
                <p>You have transferred 12000 ETB to DISTRICT DUES on Oct 14, 2026.</p>
                <p>Total debited: 12092.00 ETB</p>
            </>
        ),
        text: "Transfer complete\nService Charge of ETB80.00 and VAT\n(15%) of ETB12.00 were applied.\nYou have transferred 12000 ETB to\nDISTRICT DUES on Oct 14, 2026.\nTotal debited: 12092.00 ETB",
        title: "The bank’s fee comes first.",
        body: "The first version took the first amount with a currency in front of it, so it read the fee as the payment. I taught it to skip charges and tax, and to read amounts written either way round.",
    },
    {
        currency: "KES",
        invoice: 15000,
        before: readFirst,
        options: [1500, 15000, null],
        paper: (
            <>
                <p className="text-xl font-bold">Payment received</p>
                <p>Amount: <span aria-hidden className="select-none blur-[5px]">KES 15,000.00</span><span className="sr-only">too blurred to read</span></p>
                <p>To: DISTRICT DUES</p>
                <p>Date: 14 Oct 2026</p>
                <p>Thank you for banking with us.</p>
            </>
        ),
        text: "Payment received\nAmount:\nTo: DISTRICT DUES\nDate: 14 Oct 2026\nThank you for banking with us.",
        title: "It doesn’t guess.",
        body: "The invoice says 15,000, so it would be easy to assume the receipt does too. The software can’t read an amount, so it says so and leaves the rest to a person.",
    },
    {
        currency: "KES",
        invoice: 15000,
        before: readWithBalances,
        options: [5000, 15000, null],
        paper: (
            <>
                <p className="text-xl font-bold">Mobile money</p>
                <p>Confirmed. Ksh5,000.00 sent to DISTRICT DUES on 14/10/26 at 9:12 AM.</p>
                <p>New balance is Ksh15,000.00. Transaction cost, Ksh0.00.</p>
            </>
        ),
        text: "Mobile money\nConfirmed. Ksh5,000.00 sent to\nDISTRICT DUES on 14/10/26 at 9:12 AM.\nNew balance is Ksh15,000.00.\nTransaction cost, Ksh0.00.",
        title: "This one fooled it.",
        body: "Receipts list several amounts, so it looked for one that matched the invoice. Here, that was the balance left in the account. The club had only paid 5,000. Now it skips balances too.",
    },
];

const Marked = ({ text, invoice }: { text: string; invoice: number }) => {
    const used = readNow(text, invoice);
    const spans = findFigures(text)
        .filter((f) => f.fee || f.balance || f.start === used?.start)
        .sort((a, b) => a.start - b.start)
        .filter((f, i, all) => i === 0 || f.start !== all[i - 1].start);
    const out: ReactNode[] = [];
    let at = 0;
    for (const f of spans) {
        const word = text.slice(f.start, f.end);
        out.push(text.slice(at, f.start));
        out.push(f.fee || f.balance
            ? <s key={f.start} className="text-ink-muted decoration-2">{word}</s>
            : <mark key={f.start} className="rounded bg-accent px-1 font-bold text-accent-foreground">{word}</mark>);
        at = f.end;
    }
    return <>{out}{text.slice(at)}</>;
};

const ReadTheReceipt = () => {
    const [index, setIndex] = useState(0);
    const [picked, setPicked] = useState<number | null>();
    const top = useRef<HTMLParagraphElement>(null);

    const r = receipts[index];
    const answered = picked !== undefined;
    const last = index === receipts.length - 1;
    const now = readNow(r.text, r.invoice);
    const show = (n: number | null) => (n === null ? "No amount" : `${r.currency} ${n.toLocaleString("en")}`);

    const next = () => {
        flushSync(() => {
            setIndex(last ? 0 : index + 1);
            setPicked(undefined);
        });
        top.current?.focus({ preventScroll: true });
        top.current?.scrollIntoView({ block: "nearest" });
    };

    return (
        <section aria-labelledby="receipt" className="section bg-secondary">
            <div className="shell">
                <div className="max-w-3xl">
                    <h2 id="receipt" className="section-title">Can you read this receipt?</h2>
                    <p className="mt-5 text-xl leading-relaxed text-muted-foreground">
                        A club owes its dues and sends proof of payment. You check it first, then see
                        what the software made of it. The receipts are made up. The rules are the real ones.
                    </p>
                </div>

                <div className="mt-10 grid items-start gap-8 lg:mt-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
                    <div>
                        <p ref={top} tabIndex={-1} className="scroll-mt-28 text-lg outline-none">
                            <span className="font-semibold">Receipt {index + 1} of {receipts.length}.</span>{" "}
                            <span className="text-muted-foreground">The invoice is for {show(r.invoice)}.</span>
                        </p>
                        <div className="mt-5 max-w-md -rotate-1 space-y-3 rounded-sm bg-card p-6 text-lg leading-relaxed shadow-[0_18px_40px_-20px_hsl(var(--ink)/0.5)] sm:p-8">
                            {r.paper}
                        </div>
                    </div>

                    <div className="min-w-0">
                        <h3 id="receipt-question" className="text-2xl font-bold">How much did the club pay?</h3>
                        <div role="group" aria-labelledby="receipt-question" className="mt-4 flex flex-wrap gap-2">
                            {r.options.map((o) => (
                                <button
                                    key={String(o)}
                                    type="button"
                                    aria-pressed={picked === o}
                                    onClick={() => setPicked(o)}
                                    className={`min-h-12 rounded-full border px-5 py-2 text-lg font-semibold transition-colors ${
                                        picked === o ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"
                                    }`}
                                >
                                    {o === null ? "I can’t tell" : show(o)}
                                </button>
                            ))}
                        </div>

                        <div role="status">
                            {answered && (
                                <div key={index} className="mt-6 animate-fade-in rounded-3xl bg-ink p-6 text-white motion-reduce:animate-none sm:p-8 lg:p-10">
                                    <p className="font-display text-3xl font-bold">{r.title}</p>
                                    <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-muted">{r.body}</p>
                                    <dl className="mt-6 grid gap-x-6 gap-y-4 border-t border-ink-line pt-6 min-[480px]:grid-cols-3">
                                        {[
                                            ["You said", picked === null ? "Can’t tell" : show(picked)],
                                            ["Before", show(r.before(r.text, r.invoice))],
                                            ["Now", show(now?.value ?? null)],
                                        ].map(([who, said]) => (
                                            <div key={who}>
                                                <dt className="text-ink-muted">{who}</dt>
                                                <dd className="font-display text-xl font-bold sm:text-2xl">{said}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                    <p className="mt-6 text-ink-muted">What the OCR read</p>
                                    <p className="mt-2 whitespace-pre-line rounded-2xl bg-ink-raised p-4 font-mono text-sm leading-relaxed sm:p-5 sm:text-base">
                                        <Marked text={r.text} invoice={r.invoice} />
                                    </p>
                                    <p className="mt-6 max-w-3xl text-lg leading-relaxed">
                                        {last
                                            ? "There will be another receipt I didn’t think of. So the software can’t mark an invoice paid. A person confirms every one."
                                            : "Next stop: a person, who confirms it or sends it back."}
                                    </p>
                                </div>
                            )}
                        </div>
                        {answered && (
                            <button type="button" onClick={next} className="btn btn-solid mt-5">
                                {last ? "Start again" : "Next receipt"} <ArrowRight className="h-5 w-5" aria-hidden />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReadTheReceipt;
