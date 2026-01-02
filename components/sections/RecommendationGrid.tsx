"use client";

import { useSearchParams } from "next/navigation";
import { RecommendationCard } from "./RecommendationCard";

// Build a Client Component to handle search params so the page can be static
interface RecommendationGridProps {
    items: any[];
    categoryId: string;
    themeColorVariable: string;
}

export function RecommendationGrid({ items, categoryId, themeColorVariable }: RecommendationGridProps) {
    const searchParams = useSearchParams();
    const partnerId = searchParams.get("partner_id") || undefined;

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((rec) => (
                <RecommendationCard
                    key={rec.id}
                    {...rec}
                    category={categoryId}
                    partnerId={partnerId}
                    themeColorVariable={themeColorVariable}
                    whySelected={rec.whySelected}
                    isEditorsPick={rec.isEditorsPick}
                />
            ))}
        </div>
    );
}
