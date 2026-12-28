const CURRENCY = String.raw`(?:KES|KSH|Ksh|ETB|Birr|USD|\$)`;
const NUMBER = String.raw`([\d,]+(?:\.\d{1,2})?)`;
const FEE_CONTEXT = /(?:service\s*charge|charge|fee|fees|vat|tax|commission|levy|recovery)\b[^.]{0,30}$/i;
const BALANCE_CONTEXT = /\bbal(?:ance)?\b(?:(?!amount|paid|total|sent)\D){0,30}$/i;

const LABELLED = new RegExp(String.raw`(?:amount|paid|total|ksh)\D{0,12}?${NUMBER}`, "gi");
const GROUPED = /\b(\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+\.\d{2})\b/g;

export type Figure = { value: number; start: number; end: number; fee: boolean; balance: boolean };

const figure = (m: RegExpMatchArray, text: string): Figure => {
    const at = m.index ?? 0;
    const start = at + m[0].lastIndexOf(m[1]);
    return {
        value: Number(m[1].replace(/,/g, "")),
        start,
        end: start + m[1].length,
        fee: FEE_CONTEXT.test(text.slice(Math.max(0, at - 40), at)),
        balance: BALANCE_CONTEXT.test(text.slice(Math.max(0, start - 40), start)),
    };
};

export const findFigures = (text: string): Figure[] => {
    const all = (pattern: RegExp) => [...text.matchAll(pattern)];
    const withCurrency = [
        ...all(new RegExp(String.raw`${CURRENCY}\s*[:\-]?\s*${NUMBER}`, "gi")),
        ...all(new RegExp(String.raw`(?<![\d.,])${NUMBER}\s*${CURRENCY}\b`, "gi")),
    ].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
    return [...withCurrency, ...all(LABELLED), ...all(GROUPED)]
        .map((m) => figure(m, text))
        .filter((f) => Number.isFinite(f.value) && f.value > 0);
};

const matches = (amount: number, invoice: number) => Math.abs(amount - invoice) <= Math.max(1, invoice * 0.01);

const choose = (candidates: Figure[], invoice: number): Figure | null =>
    candidates.find((f) => matches(f.value, invoice)) ?? candidates[0] ?? null;

export const readNow = (text: string, invoice: number) =>
    choose(findFigures(text).filter((f) => !f.fee && !f.balance), invoice);

export const readWithBalances = (text: string, invoice: number) =>
    choose(findFigures(text).filter((f) => !f.fee), invoice)?.value ?? null;

export const readFirst = (text: string): number | null => {
    const prefixed = [...text.matchAll(new RegExp(String.raw`${CURRENCY}\s*[:\-]?\s*${NUMBER}`, "gi"))];
    return [...prefixed, ...text.matchAll(LABELLED), ...text.matchAll(GROUPED)]
        .map((m) => Number(m[1].replace(/,/g, "")))
        .find((v) => Number.isFinite(v) && v > 0) ?? null;
};
