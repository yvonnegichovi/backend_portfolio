import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** New page: start at the top, or at the #section asked for. Back and forward keep the browser's position. */
const ScrollManager = () => {
    const { pathname, hash, key } = useLocation();
    const how = useNavigationType();
    const last = useRef<string | null>(null);

    useLayoutEffect(() => {
        // Glide within a page, but jump when arriving from another one.
        const behavior = last.current === pathname ? "auto" : "instant";
        last.current = pathname;
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
        else if (how !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname, hash, key, how]);

    return null;
};

export default ScrollManager;
