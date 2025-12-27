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
    className,
}: RecommendationCardProps) {
    return (
        <div
            className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900",
                className
            )}
        >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                        {rating}
                    </span>
                    <span className="text-sm text-neutral-500">({reviews})</span>
                </div>

                <h3 className="mb-2 text-lg font-bold leading-tight text-neutral-900 dark:text-white">
                    {title}
                </h3>
                <p className="mb-4 flex-1 text-sm text-neutral-600 dark:text-neutral-400">
                    {description}
                </p>

                <Link
                    href={`/out?category=${category}&item=${id}${partnerId ? `&partner_id=${partnerId}` : ""}`}
                    style={{
                        // We dynamically set the button background color using the category's theme color
                        backgroundColor: themeColorVariable,
                    }}
                    className="mt-auto flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                >
                    <span>Check Details</span>
                    <ExternalLink className="h-4 w-4" />
                </Link>
            </div>
        </div>
    );
}
