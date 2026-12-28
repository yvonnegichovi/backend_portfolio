import dashboard from "@/assets/work/dashboard.webp";
import shop from "@/assets/work/shop.webp";
import suivi from "@/assets/work/suivi.webp";
import website from "@/assets/work/website.webp";
import { pages, type Slug } from "@/data/pages";

export const LAYERS = ["Interface", "API", "Data", "Background jobs", "Machine learning", "Delivery"] as const;
export type Layer = (typeof LAYERS)[number];

type Story = {
    image?: { src: string; alt: string };
    role: string;
    when: string;
    stack: string;
    links: { label: string; url: string }[];
    intro: string;
    problem: string[];
    covers?: { title: string; intro: string; groups: { name: string; items: { title: string; body: string }[] }[] };
    pathTitle: string;
    path: { layer: Layer; title: string; body: string }[];
    decisions: { title: string; body: string }[];
    results?: { value: string; label: string }[];
    part: string;
};

const stories: Record<Slug, Story> = {
    suiviparcel: {
        image: { src: suivi, alt: "The Suivi home page: Fast and reliable deliveries, with a rider on a motorbike" },
        role: "Co-founder and backend engineer",
        when: "2025 to now",
        stack: "Python, Django, Celery, Redis, PostgreSQL, PostGIS, WebSockets, Azure",
        links: [{ label: "Visit SuiviParcel", url: "https://suiviparcel.com" }],
        intro: "SuiviParcel connects people sending parcels with riders nearby, and shows the parcel moving on a map. I co-founded it, and I’ve been building its backend since the beginning.",
        problem: [
            "Every delivery has three worried people in it. The sender wants to know it was picked up. The rider wants to know they’ll be paid. The person waiting wants to know when to be at the gate.",
            "Each of those worries becomes a request to the same backend, often in the same minute. My job was to answer all of them quickly without the system falling over.",
        ],
        pathTitle: "Follow one parcel",
        path: [
            { layer: "Interface", title: "A sender asks for a pickup", body: "The app sends the parcel and both locations. I shape each response so the screen gets what it needs in one call." },
            { layer: "API", title: "The API checks the request", body: "Who are you, is this valid, and are you asking too often? Sign-in, validation and rate limits all happen before anything is saved." },
            { layer: "Data", title: "The database finds a rider", body: "PostGIS measures the distance to every eligible rider and sorts them into tiers, nearest first." },
            { layer: "Background jobs", title: "The rider’s phone buzzes", body: "Celery sends the push, SMS and email in the background. Nobody waits on a loading screen for a message to go out." },
            { layer: "Data", title: "The map moves", body: "The rider’s position updates in under three seconds, so “almost there” means almost there." },
            { layer: "API", title: "A code closes the delivery", body: "The receiver gets a one-time code by SMS or email. No code, no delivery. That ends the “I never got it” argument." },
            { layer: "Background jobs", title: "The invoice sends itself", body: "The invoice is generated as a PDF and emailed. I built the invoicing app that does it." },
        ],
        decisions: [
            { title: "Nearest riders first, not everyone at once", body: "Telling every rider about every parcel is easy to build, and riders soon learn to ignore it. I built assignment in distance tiers so the offer goes to someone who can actually take it." },
            { title: "A retry must never send twice", body: "Workers crash and overlap. For our sign-up campaign, each message is recorded once per person and step, so running the job again can’t spam anyone." },
            { title: "Limits that fit the endpoint", body: "A login and a map refresh shouldn’t share a limit. I set them endpoint by endpoint, tested them, then relaxed the ones that were getting in real users’ way." },
        ],
        results: [
            { value: "Under 3s", label: "for a location update" },
            { value: "100,000+", label: "notifications and reports a month" },
            { value: "About 40%", label: "faster API responses" },
            { value: "About 60%", label: "better database performance" },
        ],
        part: "I led a 12-member team across time zones, and I still write code. Mine is mostly in parcels, notifications, wallets, ratings and invoicing. The mobile app and much of the platform around it are my teammates’ work.",
    },
    "district-dashboard": {
        image: { src: dashboard, alt: "The sign-in page of the Rotaract District 9216 management system" },
        role: "Co-developer",
        when: "2026 to now",
        stack: "Next.js, React, TypeScript, Supabase, PostgreSQL, Tesseract OCR",
        links: [{ label: "Open the dashboard", url: "https://dashboard.rotaractdistrict9216.org" }],
        intro: "The system Rotaract District 9216 runs on: members, monthly reports, dues, payments, recruitment and support, for more than 600 people in about 78 clubs, across Kenya, Ethiopia and Eritrea.",
        problem: [
            "The district is run by volunteers, and the volunteers change every year. Reports lived in spreadsheets. Dues were chased by email. When an officer moved on, so did everything they knew.",
            "I serve on the district team myself, so I’m also one of the users. If something is annoying, I hear about it quickly.",
        ],
        covers: {
            title: "What the district runs on it",
            intro: "Eleven jobs that used to live in different places, sharing one set of members, roles and permissions.",
            groups: [
                {
                    name: "People",
                    items: [
                        { title: "Accounts and roles", body: "Officers change every year. Accounts are created, updated and removed in one place, and each role keeps its records for the next person." },
                        { title: "Members", body: "Every club keeps its member list and yearly biodata up to date. Much of the rest depends on those numbers." },
                        { title: "Support", body: "Anyone stuck can open a ticket. The replies and the full history stay with it." },
                    ],
                },
                {
                    name: "Money",
                    items: [
                        { title: "Dues", body: "Invoices are worked out from member numbers and sent to each club. Clubs upload a receipt, and an officer confirms it." },
                        { title: "Requisitions", body: "Officers request funds line by line. Three people approve at district level, and each line keeps its proof of payment." },
                        { title: "Shop", body: "The shop team adds items, tracks stock by size and colour, and follows each order from payment to collection." },
                    ],
                },
                {
                    name: "Progress",
                    items: [
                        { title: "Reports", body: "The district writes its own questions, sees who has reported, and passes each report up for approval." },
                        { title: "Strategic plan", body: "A yearly plan breaks down into quarterly and monthly targets. Whatever is missed carries forward." },
                        { title: "Analytics", body: "Membership, dues, Rotary Foundation giving, club leadership and reporting rates, plus the clubs that need a follow-up." },
                    ],
                },
                {
                    name: "Public",
                    items: [
                        { title: "Stories", body: "Blog posts, projects and the district leader’s messages go from draft to review to published, each step with its own role." },
                        { title: "Website", body: "Officers, open roles and member counts are updated here once, and the public site follows." },
                    ],
                },
            ],
        },
        pathTitle: "Follow one month",
        path: [
            { layer: "Interface", title: "A director files a report", body: "The form is one the district builds itself, with no developer needed to change a question." },
            { layer: "API", title: "The server checks role and date", body: "Each role sees only its own club, region or country. After the country’s deadline the month locks, whatever the screen says." },
            { layer: "Data", title: "The figures add themselves up", body: "Approved reports compile into one club report. Permissions are enforced in the database too, not only in the app." },
            { layer: "Background jobs", title: "Dues go out", body: "Invoices are calculated from member numbers, turned into PDFs, emailed and followed up with reminders." },
            { layer: "Machine learning", title: "The receipt gets read", body: "A club uploads a payment receipt. OCR reads the amount and compares it with the invoice." },
            { layer: "Interface", title: "A person makes the call", body: "Matched or not, an officer confirms every receipt before the invoice counts as paid. The software helps. It doesn’t get the last word." },
            { layer: "Delivery", title: "The public site updates", body: "Officers, open roles and member counts flow to the district website through a secured API." },
        ],
        decisions: [
            { title: "Data belongs to the role, not the person", body: "Deleting an account used to put its records at risk. I moved ownership to the role, so next year’s officer opens the system and carries on where the last one stopped." },
            { title: "Teaching OCR what a bank charge is", body: "Some receipts list the service charge first, and we were reading that as the payment. I taught it to skip fees and tax, handle both ways banks write amounts, and backed it with tests." },
            { title: "Dry run first", body: "When the payment deadline moved, every invoice was wrong overnight. My script showed what it would do before doing it, then reissued 72 PDFs and notified only the 18 clubs that needed to know." },
        ],
        results: [
            { value: "600+", label: "people use it" },
            { value: "About 78", label: "clubs on one system" },
            { value: "3", label: "countries: Kenya, Ethiopia and Eritrea" },
            { value: "72", label: "invoices corrected in one run" },
        ],
        part: "This is a two-person build. My colleague started the platform, including the first version of invoicing and OCR, and leads on requisitions. I led the redesign and built role succession, strategic planning, recruitment, shop management, the reporting deadline rules and the links to the website. We share the rest.",
    },
    "district-shop": {
        image: { src: shop, alt: "The Rotaract Shop home page: Wear the project, fund the cause" },
        role: "Sole developer",
        when: "2026",
        stack: "Next.js, TypeScript, Tailwind CSS, PostgreSQL, M\u2011Pesa Daraja, Stripe",
        links: [{ label: "Visit the shop", url: "https://shop.rotaractdistrict9216.org" }],
        intro: "An online shop for district merchandise. No accounts, no fuss: pick a shirt, pay with M\u2011Pesa, collect it.",
        problem: [
            "Selling a shirt online sounds simple until two people want the last one. Then add M\u2011Pesa, where the confirmation can land in seconds, or after the buyer has closed the page and gone for lunch.",
            "Get it wrong and you’ve taken someone’s money for something you don’t have. So I designed this one around the bad days.",
        ],
        pathTitle: "Follow one order",
        path: [
            { layer: "Interface", title: "A buyer taps checkout", body: "No sign-up. An order number and a phone number are enough to find the order again." },
            { layer: "API", title: "The price is worked out again", body: "The server recalculates everything from the database. What the browser claims the price is doesn’t matter." },
            { layer: "Data", title: "The shirt is held", body: "Placing the order and holding the stock happen in one transaction. Both work, or neither does." },
            { layer: "API", title: "M\u2011Pesa asks for a PIN", body: "The buyer gets the prompt on their phone. If M\u2011Pesa goes quiet, the shop asks Safaricom what happened." },
            { layer: "Data", title: "The payment counts once", body: "Payment messages can arrive twice. Each reference is unique, so a repeat changes nothing." },
            { layer: "Background jobs", title: "Forgotten orders let go", body: "Every five minutes, expired orders give their stock back. If the money turns up late, the order takes it again." },
        ],
        decisions: [
            { title: "Put the stock rule in the database", body: "The dashboard and the shop both touch stock. Keeping the rule in PostgreSQL means neither one can forget it." },
            { title: "Never lose track of money", body: "People mistype account numbers. A payment that matches no order isn’t dropped. It’s passed on as unmatched, and an underpayment is recorded without marking the order paid." },
            { title: "No customer accounts", body: "Nobody wants a password for a T\u2011shirt. Leaving accounts out made checkout shorter, and left us with less personal data to protect." },
        ],
        part: "All of it: design, storefront, payments and database rules, plus the stock and order screens inside the dashboard.",
    },
    "district-website": {
        image: { src: website, alt: "The Rotaract District 9216 home page, with towns joined in an elastic web" },
        role: "Sole developer",
        when: "2026 to now",
        stack: "React, TanStack Start, TypeScript, Tailwind CSS, Supabase, Vercel",
        links: [{ label: "Visit the website", url: "https://rotaractdistrict9216.org" }],
        intro: "The public face of Rotaract District 9216: clubs, events, projects and open roles across the region.",
        problem: [
            "Someone thinking of joining has one real question: is there a club near me? A long list of names answers it badly.",
            "The other problem was trust. Club sites go stale because someone has to remember to update them. I wanted one that keeps itself current.",
        ],
        pathTitle: "Follow one visitor",
        path: [
            { layer: "Interface", title: "They pull a town", body: "The home page draws every town with a club as an elastic web. Pull one and the rest respond. It says “we’re connected” without a paragraph." },
            { layer: "Interface", title: "They find their club", body: "The clubs page has a map, member counts, and when and where each club meets." },
            { layer: "API", title: "The answer is current", body: "Leaders, clubs and open roles come from the systems the district already uses. There’s no second copy to forget." },
            { layer: "Data", title: "Private stays private", body: "The public can read how many members a club has. Names and contacts never leave the database." },
            { layer: "Background jobs", title: "They say hello", body: "A server function takes the membership form and gets it to the right people." },
            { layer: "Delivery", title: "The next person finds it on Google", body: "The sitemap is generated with every build, images are compressed, and each page has its own title and description." },
        ],
        decisions: [
            { title: "I wrote the physics myself", body: "The web is springs and a little maths, not a heavy animation library. If a visitor’s device asks for less motion, it respects that." },
            { title: "One source of truth", body: "Officers are read from their dashboard profiles. When a role changes hands there, the website follows." },
            { title: "Share the number, not the list", body: "I gave the website a function that returns counts only. It can’t leak a member’s details because it never receives them." },
        ],
        part: "Design, build, content structure, search optimisation and deployment. The network on my own home page is a cousin of this one.",
    },
    pulsecontrol: {
        role: "Creator",
        when: "2026",
        stack: "Django REST Framework, React, Vite, PostgreSQL, Zustand, GitHub Actions",
        links: [
            { label: "Open PulseControl", url: "https://pulsecontrol.yvonnegichovi.com" },
            { label: "Browse the API", url: "https://pulsecontrol-api.yvonnegichovi.com/api/docs/" },
            { label: "Read the code", url: "https://github.com/yvonnegichovi/boilerplate" },
        ],
        intro: "An open-source starting point for products that serve many organisations: sign-in, teams, invitations, permissions and tasks, already working together.",
        problem: [
            "The first weeks of a project go to the same things: sign-in, permissions, pipelines. When they’re rushed, they become the parts nobody wants to touch a year later.",
            "So I built them once, carefully, and wrote down why. The next project starts at the interesting part.",
        ],
        pathTitle: "Follow one request",
        path: [
            { layer: "Interface", title: "Someone opens their team’s tasks", body: "The React app keeps personal tasks and organisation tasks apart, so it’s always clear whose work you’re looking at." },
            { layer: "API", title: "The token is checked", body: "Tokens rotate, and used ones are blacklisted. A stolen one doesn’t stay useful for long." },
            { layer: "API", title: "The address names the organisation", body: "The organisation is in the URL, and membership is checked before any task is read." },
            { layer: "Data", title: "Only their rows come back", body: "Every record belongs to one organisation, so one customer’s data can’t wander into another’s." },
            { layer: "Delivery", title: "A change has to earn its place", body: "Checks run on every pull request, and the main branches are protected. That includes from me." },
        ],
        decisions: [
            { title: "An invitation should be hard to misuse", body: "Each link works once and expires after seven days. An organisation can only have one invitation per email, and an admin can cancel it before it’s used." },
            { title: "Write the reason down", body: "Big choices get a short decision record in the repo. Six months later, “why did we do it this way?” has an answer." },
            { title: "Test the boundaries hardest", body: "There are 177 backend tests, and organisations and permissions get their own. That’s where a mistake would hurt most." },
        ],
        part: "All of it. It’s public, so you can check my work.",
    },
};

export const projects = pages.map((p) => ({ ...p, ...stories[p.slug] }));
export type Project = (typeof projects)[number];
