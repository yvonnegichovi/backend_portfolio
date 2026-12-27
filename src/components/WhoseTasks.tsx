import { Fragment, useState } from "react";
import { Minus } from "lucide-react";

type Key = "url" | "header" | "token";

const options: { key: Key; name: string; request: string; extra?: string; verdict: { title: string; body: string } }[] = [
    {
        key: "url",
        name: "In the address",
        request: "GET /organisations/acme/tasks/",
        verdict: { title: "Same as me.", body: "You can see it, share it and find it in a log. It isn’t free, though. Here’s how it holds up, and what it costs." },
    },
    {
        key: "header",
        name: "In a request header",
        request: "GET /tasks/",
        extra: "X-Organisation-ID: acme",
        verdict: { title: "It works, but quietly.", body: "Addresses stay short and the server code is similar. What put me off is that the most important fact about the request is the one you can’t see." },
    },
    {
        key: "token",
        name: "In the sign-in token",
        request: "GET /tasks/",
        extra: "token { organisation: acme }",
        verdict: { title: "Tidy, until someone has two jobs.", body: "The token is signed, so it can’t be edited. But it ties who you are to where you’re working, and Wanjiru works in two places." },
    },
];

const tests: { situation: string; result: Record<Key, string> }[] = [
    {
        situation: "She has both organisations open in two tabs",
        result: {
            url: "Each tab has its own address, so they never mix.",
            header: "Fine, as long as every tab remembers to send the right header.",
            token: "The tabs share one sign-in. Switch one and you’ve switched both.",
        },
    },
    {
        situation: "She moves from Acme to Baraka",
        result: {
            url: "She follows another link.",
            header: "The app changes a header it keeps somewhere.",
            token: "She needs a new token first.",
        },
    },
    {
        situation: "Something breaks and I open the logs",
        result: {
            url: "The organisation is right there in the address.",
            header: "Every organisation looks the same unless I log the header too.",
            token: "Every organisation looks the same unless I log what’s in the token.",
        },
    },
    {
        situation: "She types the name of an organisation she isn’t in",
        result: {
            url: "Easy to try, and refused. Membership is checked, whatever the address says.",
            header: "Refused, if membership is checked. A header can be edited too.",
            token: "She can’t edit it. But if she’s removed, the old token still says she belongs.",
        },
    },
];

const costs = [
    "Longer addresses, on every route.",
    "One more lookup on every request.",
    "Every new feature has to say which organisation it belongs to.",
];

/** The project's hardest decision, handed to the reader before the answer is shown. */
const WhoseTasks = () => {
    const [picked, setPicked] = useState<Key | null>(null);
    const choice = options.find((o) => o.key === picked);
    const same = picked === "url";

    return (
        <section aria-labelledby="whose" className="section bg-secondary">
            <div className="shell">
                <div className="max-w-3xl">
                    <h2 id="whose" className="section-title">What would you do?</h2>
                    <p className="mt-5 text-xl leading-relaxed text-muted-foreground">
                        Wanjiru works for two organisations, Acme and Baraka. She asks for her tasks.
                        How should the server know which organisation she means?
                    </p>
                </div>

                <div role="group" aria-label="Where should the organisation go?" className="mt-10 grid gap-3 md:grid-cols-3 md:gap-5 lg:mt-12">
                    {options.map((o) => {
                        const on = picked === o.key;
                        return (
                            <button
                                key={o.key}
                                type="button"
                                aria-pressed={on}
                                onClick={() => setPicked(o.key)}
                                className={`flex min-w-0 flex-col rounded-3xl border p-5 text-left transition-colors lg:p-7 ${
                                    on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"
                                }`}
                            >
                                <span className="font-display text-xl font-bold lg:text-2xl">{o.name}</span>
                                <span className={`mt-3 font-mono text-sm leading-relaxed [overflow-wrap:anywhere] lg:text-base ${on ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                                    {o.request.split(/(?<=\w\/)/).map((part) => <Fragment key={part}>{part}<wbr /></Fragment>)}
                                    {o.extra && <span className="block">{o.extra}</span>}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div role="status" className="mt-5">
                    {!choice ? (
                        <p className="py-3 text-lg text-muted-foreground">Pick one, and I’ll show you what I chose.</p>
                    ) : (
                        <div key={choice.key} className="animate-fade-in rounded-3xl bg-ink p-6 text-white motion-reduce:animate-none sm:p-8 lg:p-10">
                            <p className="font-display text-3xl font-bold">{choice.verdict.title}</p>
                            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-muted">{choice.verdict.body}</p>
                        </div>
                    )}
                </div>

                {choice && (
                    <div key={choice.key} className="animate-fade-in motion-reduce:animate-none">
                        <div className="mt-5 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10">
                            <h3 className="text-2xl font-bold">I put four situations to {same ? "it" : "both"}</h3>
                            <ul className="mt-5 divide-y divide-border">
                                {tests.map((t) => (
                                    <li key={t.situation} className={`grid gap-4 py-5 md:gap-8 ${same ? "md:grid-cols-[2fr_3fr]" : "md:grid-cols-3"}`}>
                                        <p className="font-semibold">{t.situation}</p>
                                        {!same && (
                                            <p className="text-muted-foreground">
                                                <span className="block text-sm font-semibold text-foreground">Yours: {choice.name.toLowerCase()}</span>
                                                {t.result[choice.key]}
                                            </p>
                                        )}
                                        <p className={same ? "text-muted-foreground" : ""}>
                                            {!same && <span className="block text-sm font-semibold text-primary">Mine: in the address</span>}
                                            {t.result.url}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="mt-5 grid gap-5 md:grid-cols-2">
                            <div className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                                <h3 className="text-2xl font-bold">What it cost me</h3>
                                <ul className="mt-4 space-y-3">
                                    {costs.map((c) => (
                                        <li key={c} className="flex gap-3 text-lg text-muted-foreground"><Minus className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />{c}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                                <h3 className="text-2xl font-bold">When I’d change my mind</h3>
                                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                                    If nobody could ever belong to two organisations, I’d leave it out of
                                    the address and look it up from the account. Fewer parts, same answer.
                                </p>
                                <a
                                    href="https://github.com/yvonnegichovi/boilerplate/tree/main/docs/adr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link mt-4 inline-block py-2"
                                >
                                    Read the decision record
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default WhoseTasks;
