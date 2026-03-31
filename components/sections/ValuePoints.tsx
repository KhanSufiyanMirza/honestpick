import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

interface ValuePoint {
    title: string;
    description: string;
    iconName: string;
}

interface ValuePointsProps {
    points: ValuePoint[];
    themeColorVariable: string;
    className?: string;
}

// This section is repurprosed to "Our Selection Process" 
// The actual content (icons/text) is passed via props/config, but we style it here.
export function ValuePoints({ points, themeColorVariable, className }: ValuePointsProps) {
    return (
        <section className={cn("px-6 py-12 md:py-20", className)}>
            <div className="mx-auto max-w-lg mb-10 text-center">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">How We Selected These</h2>
            </div>
            <div className="mx-auto max-w-lg space-y-8 md:grid md:max-w-4xl md:grid-cols-3 md:gap-8 md:space-y-0 lg:max-w-6xl">
                {points.map((point, idx) => {
                    // Dynamic Icon lookup
                    // @ts-ignore - LucideIcons is a module of exports, we trust the config string matches a key
                    const Icon = LucideIcons[point.iconName] || LucideIcons.CheckCircle;

                    return (
                        <div key={idx} className="flex gap-4">
                            <div
                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-opacity-10"
                                style={{ backgroundColor: `color-mix(in srgb, ${themeColorVariable} 12%, transparent)` }}
                            >
                                <Icon
                                    className="h-6 w-6"
                                    style={{ color: themeColorVariable }}
                                />
                            </div>
                            <div>
                                <h3 className="mb-1 font-bold text-neutral-900 dark:text-white">
                                    {point.title}
                                </h3>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                    {point.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
