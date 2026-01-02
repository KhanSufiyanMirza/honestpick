"use client";

import { useTransition } from "react";

interface HeroCTAProps {
    themeColorVariable: string;
}

export function HeroCTA({ themeColorVariable }: HeroCTAProps) {
    return (
        <button
            onClick={() => {
                const el = document.getElementById("recommendations");
                el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center justify-center rounded-xl px-8 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/20 transition-transform hover:scale-105 active:scale-95"
            style={{ backgroundColor: themeColorVariable }}
        >
            View the List
        </button>
    );
}
