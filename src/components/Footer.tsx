const links = [
    { label: "GitHub", url: "https://github.com/yvonnegichovi" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yvonne-gichovi-2b0753223/" },
];

const Footer = () => (
    <footer className="bg-ink pb-10 text-ink-muted">
        <div className="shell"><div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-line pr-16 pt-8 lg:pr-20">
            <p>© {new Date().getFullYear()} Yvonne Gichovi</p>
            <ul className="flex gap-6">
                {links.map((l) => (
                    <li key={l.url}>
                        <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 font-medium hover:text-white hover:underline">
                            {l.label}
                        </a>
                    </li>
                ))}
            </ul>
        </div></div>
    </footer>
);

export default Footer;
