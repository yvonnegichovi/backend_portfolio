/* The shop's stock and payment rules, in miniature. They mirror shop_create_order(),
   shop_expire_orders(), the order status trigger and markOrderPaid() in the real shop. */

export const PRICE = 1000;
export type Buyer = "amina" | "brian";
export const BUYERS: Record<Buyer, { name: string; order: string }> = {
    amina: { name: "Amina", order: "RS7K2M" },
    brian: { name: "Brian", order: "RS9QXB" },
};

type Status = "PENDING" | "PAID" | "EXPIRED";
type Payment = { reference: string; buyer: Buyer; amount: number; note: "Counted" | "Follow up" };
export type Shop = {
    stock: number;
    orders: { buyer: Buyer; status: Status }[];
    payments: Payment[];
    refused: Buyer[];
    message: { title: string; body: string };
};

export type Action =
    | { type: "order" | "pay" | "payHalf" | "resend"; buyer: Buyer }
    | { type: "wait" }
    | { type: "reset" };

export const start: Shop = {
    stock: 1,
    orders: [],
    payments: [],
    refused: [],
    message: { title: "One shirt left.", body: "Amina and Brian both want it. Pick an attack, or play both buyers yourself." },
};

const statusOf = (s: Shop, b: Buyer) => s.orders.find((o) => o.buyer === b)?.status;
const paidRef = (s: Shop, b: Buyer) => s.payments.find((p) => p.buyer === b && p.note === "Counted");

export const can = (s: Shop, a: Action): boolean => {
    if (a.type === "reset") return true;
    if (a.type === "wait") return s.orders.some((o) => o.status === "PENDING");
    const status = statusOf(s, a.buyer);
    if (a.type === "order") return !status;
    if (a.type === "pay") return status === "PENDING" || status === "EXPIRED";
    if (a.type === "payHalf") return status === "PENDING" && !s.payments.some((p) => p.buyer === a.buyer);
    return Boolean(paidRef(s, a.buyer));
};

const setStatus = (s: Shop, buyer: Buyer, status: Status) =>
    s.orders.map((o) => (o.buyer === buyer ? { ...o, status } : o));

export const step = (s: Shop, a: Action): Shop => {
    if (a.type === "reset") return start;
    if (!can(s, a)) return s;

    if (a.type === "wait") {
        const lapsed = s.orders.filter((o) => o.status === "PENDING").length;
        return {
            ...s,
            stock: s.stock + lapsed,
            orders: s.orders.map((o) => (o.status === "PENDING" ? { ...o, status: "EXPIRED" } : o)),
            message: { title: "The hold ran out.", body: "Thirty minutes without payment. A job that runs every five minutes expired the order, and the shirt went back on the shelf." },
        };
    }

    const { name } = BUYERS[a.buyer];
    if (a.type === "order") {
        if (s.stock < 1) {
            return {
                ...s,
                refused: s.refused.includes(a.buyer) ? s.refused : [...s.refused, a.buyer],
                message: { title: `${name} was turned away.`, body: "Checkout locks the product row, so orders queue instead of racing. By this one’s turn, the count was 0. Nobody was charged." },
            };
        }
        return {
            ...s,
            stock: s.stock - 1,
            orders: [...s.orders, { buyer: a.buyer, status: "PENDING" }],
            refused: s.refused.filter((b) => b !== a.buyer),
            message: { title: `${name} holds the shirt.`, body: "The order and the stock change are one transaction. There’s no moment when one exists without the other." },
        };
    }

    if (a.type === "resend") {
        return {
            ...s,
            message: { title: "Ignored, on purpose.", body: `Receipt ${paidRef(s, a.buyer)?.reference} is already in the table, and receipts are unique. The message can arrive ten times and count once.` },
        };
    }

    const reference = `TLR${s.payments.length + 1}${a.buyer === "amina" ? "A" : "B"}4X`;
    if (a.type === "payHalf") {
        return {
            ...s,
            payments: [...s.payments, { reference, buyer: a.buyer, amount: PRICE / 2, note: "Follow up" }],
            message: { title: "Recorded, but not paid.", body: `The money is saved so it can’t get lost, and the team is told to follow up with ${name}. The shirt doesn’t leave until the total is covered.` },
        };
    }

    const late = statusOf(s, a.buyer) === "EXPIRED";
    const stock = late ? s.stock - 1 : s.stock;
    const message = !late
        ? { title: `${name} has a shirt.`, body: "The amount covers the total, so the order is paid. The stock was already taken when the order was placed." }
        : stock < 0
            ? { title: "You broke it. Stock is \u22121.", body: "Both people paid for one shirt. I can’t stop a payment that’s already on its way, so I chose not to hide it. Both orders stay, and \u22121 shows up in red on the team’s dashboard: you owe someone a shirt." }
            : { title: "Late, but still good.", body: `${name}’s order had expired, but the shirt was still there. The payment brings the order back and takes the stock again.` };
    return {
        ...s,
        stock,
        orders: setStatus(s, a.buyer, "PAID"),
        payments: [...s.payments, { reference, buyer: a.buyer, amount: PRICE, note: "Counted" }],
        message,
    };
};

export const ATTACKS: { name: string; hint: string; script: Action[] }[] = [
    { name: "Two buyers at once", hint: "Both tap checkout for the last shirt.", script: [{ type: "order", buyer: "amina" }, { type: "order", buyer: "brian" }] },
    { name: "The same payment twice", hint: "M\u2011Pesa repeats its message.", script: [{ type: "order", buyer: "amina" }, { type: "pay", buyer: "amina" }, { type: "resend", buyer: "amina" }] },
    { name: "Pay half", hint: "KES 500 for a KES 1,000 shirt.", script: [{ type: "order", buyer: "amina" }, { type: "payHalf", buyer: "amina" }] },
    { name: "Pay after the hold ends", hint: "The money lands late.", script: [{ type: "order", buyer: "amina" }, { type: "wait" }, { type: "pay", buyer: "amina" }] },
    { name: "Pay late, after it’s sold", hint: "This one gets through.", script: [{ type: "order", buyer: "amina" }, { type: "wait" }, { type: "order", buyer: "brian" }, { type: "pay", buyer: "brian" }, { type: "pay", buyer: "amina" }] },
];
