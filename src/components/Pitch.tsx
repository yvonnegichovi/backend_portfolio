import Reveal from "@/components/Reveal";

const facts = [
    { value: "Thousands", label: "of people use the platform I co-founded" },
    { value: "100,000+", label: "notifications and reports it handles a month" },
    { value: "12", label: "people on the team I led across time zones" },
    { value: "600+", label: "people use the dashboard I co-develop, in three countries" },
];

const Pitch = () => (
    <section id="about" className="section">
        <div className="shell">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                <Reveal>
                    <h2 className="section-title">If I had two minutes with you</h2>
                </Reveal>
                <Reveal className="max-w-3xl space-y-6 text-xl leading-relaxed text-muted-foreground 2xl:text-2xl 2xl:leading-relaxed">
                    <p className="font-display text-2xl font-semibold leading-snug text-foreground md:text-3xl 2xl:text-4xl">
                        I love taking a product from an idea to something people depend on.
                    </p>
                    <p>
                        I did it with SuiviParcel, the delivery platform I co-founded. I’m doing it
                        again for Rotaract District 9216, where I look after the website, the shop
                        and the system about 78 clubs run on.
                    </p>
                    <p>
                        I don’t stop at my part of the stack. I’ll design the screen, write the API
                        behind it, model the data, set up the pipeline, and answer the message when
                        something breaks. When a problem calls for machine learning, I build that
                        in too. When it doesn’t, I’ll say so.
                    </p>
                    <p>
                        I came to software from industrial chemistry and quality auditing. It shows.
                        I ask questions early, I write things down, and I like proof.
                    </p>
                </Reveal>
            </div>
            <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t-2 border-foreground pt-8 lg:grid-cols-4">
                {facts.map((f) => (
                    <div key={f.label} className="flex flex-col-reverse justify-end gap-1">
                        <dt className="max-w-[17rem] text-muted-foreground sm:text-lg">{f.label}</dt>
                        <dd className="font-display text-2xl font-bold min-[380px]:text-3xl sm:text-4xl text-primary 2xl:text-5xl">{f.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

export default Pitch;
