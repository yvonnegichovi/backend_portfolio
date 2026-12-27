import { useState, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";
import Reveal from "@/components/Reveal";

const EMAIL = "yvonnegichovi@gmail.com";
const topics = ["A role on your team", "A contract", "A product to build", "Something else"];

const field =
    "mt-2 w-full rounded-xl border border-input bg-card px-4 py-3 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring";

/** The site is static, so the form writes the email and the visitor's own mail app sends it. */
const mailto = (data: FormData) => {
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `${get("topic")}: ${get("name")}`;
    const body = [
        get("message"),
        get("name"),
    ].filter(Boolean).join("\n\n");
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const Contact = () => {
    const [drafted, setDrafted] = useState(false);
    const [copied, setCopied] = useState(false);

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        window.location.href = mailto(new FormData(e.currentTarget));
        setDrafted(true);
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Clipboard blocked: the address is on the page to select by hand.
        }
    };

    return (
        <section id="contact" className="section bg-ink text-white">
            <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
                <Reveal>
                    <h2 className="section-title">Let’s talk</h2>
                    <p className="mt-6 text-xl leading-relaxed text-ink-muted">
                        If you’re building something, or your team needs an engineer who’ll own the whole thing, I’d love to hear about it.
                    </p>
                    <div className="mt-10 space-y-2 text-lg">
                        <div className="flex flex-wrap items-center gap-x-4">
                            <a href={`mailto:${EMAIL}`} className="break-all py-2 font-semibold underline decoration-accent decoration-2 underline-offset-4">
                                {EMAIL}
                            </a>
                            <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 text-base text-ink-muted hover:text-white">
                                {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                            </button>
                        </div>
                        <p><a href="tel:+254716684272" className="inline-block py-2 font-semibold hover:underline">+254 716 684 272</a></p>
                        <p className="py-2 text-ink-muted">Nairobi, working worldwide</p>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <form onSubmit={onSubmit} className="space-y-6 rounded-3xl bg-background p-6 text-foreground sm:p-9">
                        <label className="block font-semibold">
                            Your name
                            <input name="name" required autoComplete="name" className={field} />
                        </label>
                        <label className="block font-semibold">
                            What’s it about?
                            <select name="topic" required defaultValue="" className={`${field} h-[3.125rem]`}>
                                <option value="" disabled>Choose one</option>
                                {topics.map((t) => <option key={t}>{t}</option>)}
                            </select>
                        </label>
                        <label className="block font-semibold">
                            Tell me more
                            <textarea name="message" required rows={5} className={`${field} resize-y`} />
                        </label>
                        <button type="submit" className="btn btn-solid w-full">Write the email</button>
                        <p role="status" className="text-muted-foreground">
                            {drafted
                                ? "Ready to send in your email app. Nothing opened? Copy my address instead."
                                : "Opens in your email app, ready to send."}
                        </p>
                    </form>
                </Reveal>
            </div>
        </section>
    );
};

export default Contact;
