/* Titles and descriptions for the project pages. Also read at build time (vite.config.ts). */
export const pages = [
    { slug: "suiviparcel", name: "SuiviParcel", headline: "“Where is my parcel?”, answered live", hook: "A delivery platform I co-founded and took from an idea to thousands of users." },
    { slug: "district-dashboard", name: "District 9216 Dashboard", headline: "78 clubs, one place to run them", hook: "Reports, dues and support for 600+ people in three countries, built to outlive the people using it." },
    { slug: "district-shop", name: "District 9216 Shop", headline: "One shirt left, two people who want it", hook: "M\u2011Pesa payments arrive when they feel like it. The stock still has to add up. Go on, try to break it." },
    { slug: "district-website", name: "District 9216 Website", headline: "A website you can pull on", hook: "Every dot is a town with a club. Grab one and the whole district moves." },
    { slug: "pulsecontrol", name: "PulseControl", headline: "The foundation I start from", hook: "My open-source base for products with many organisations. It starts with one question: whose data is this?" },
] as const;

export type Slug = (typeof pages)[number]["slug"];
