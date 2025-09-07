import { useEffect, useState } from "react";

export default function useLocalBookmarks() {
    const [bookmarks, setBookmarks] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("sd_bookmarks") || "[]");
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("sd_bookmarks", JSON.stringify(bookmarks));
    }, [bookmarks]);

    const toggle = (id) =>
        setBookmarks((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );

    return { bookmarks, toggle };
}
