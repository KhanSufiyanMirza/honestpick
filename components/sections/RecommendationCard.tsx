import Image from "next/image";
import Link from "next/link";
import { Star, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface RecommendationCardProps {
    id: string;
    title: string;
    description: string;
    image: string;
    rating: number;
    reviews: number;
    category: string;
    themeColorVariable: string; // e.g. 'var(--color-fitness)'
    partnerId?: string;
    whySelected: string;
    isEditorsPick?: boolean;
    className?: string;
}

export function RecommendationCard({
    id,
    title,
    description,
    image,
    rating,
    reviews,
    category,
    partnerId,
    themeColorVariable,
    whySelected,
    isEditorsPick,
    className,
}: RecommendationCardProps) {
    return (
        <div
            className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900",
                className
            )}
        >
            {isEditorsPick && (
                <div
                    className="absolute left-0 top-0 z-10 rounded-br-2xl px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
                    style={{ backgroundColor: themeColorVariable }}
                >
                    Editor&apos;s Pick
                </div>
            )}

            <div className="relative aspect-square w-full overflow-hidden bg-white">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>

            <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
                            {rating}
                        </span>
                        <span className="text-xs text-neutral-400">({reviews.toLocaleString()})</span>
                    </div>
                </div>

                <h3 className="mb-2 text-xl font-bold leading-tight text-neutral-900 dark:text-white">
                    {title}
                </h3>
                <p className="mb-6 text-sm text-neutral-600 dark:text-neutral-400">
                    {description}
                </p>

                <div className="mb-6 flex-1 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-800/50">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Why It&apos;s On The List</p>
                    <p className="text-sm font-medium italic text-neutral-800 dark:text-neutral-200 leading-relaxed">&ldquo;{whySelected}&rdquo;</p>
                </div>

                <Link
                    href={`/out?category=${category}&item=${id}${partnerId ? `&partner_id=${partnerId}` : ""}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        backgroundColor: isEditorsPick ? themeColorVariable : undefined,
                    }}
                    className={cn(
                        "mt-auto flex w-full items-center justify-center gap-2 rounded-xl border py-4 text-sm font-bold transition-all hover:opacity-90 active:scale-95",
                        isEditorsPick
                            ? "border-transparent text-white shadow-lg"
                            : "border-neutral-200 bg-white text-neutral-900 shadow-sm hover:border-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:hover:border-neutral-600"
                    )}
                >
                    <span>Check Price & Availability</span>
                    <ExternalLink className="h-4 w-4" />
                </Link>
            </div>
        </div>
    );
}
