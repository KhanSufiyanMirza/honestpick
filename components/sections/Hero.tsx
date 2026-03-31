import { LucideIcon } from "lucide-react";
import { HeroCTA } from "./HeroCTA";
import { cn } from "@/lib/utils";

interface HeroProps {
    title: string;
    subtitle: string;
    Icon: LucideIcon;
    themeColorVariable: string;
    className?: string;
}

export function Hero({
    title,
    subtitle,
    Icon,
    themeColorVariable,
    className,
}: HeroProps) {
    return (
        <section className={cn("relative overflow-hidden px-6 py-12 md:py-20", className)}>
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-10 blur-3xl"
                style={{ backgroundColor: themeColorVariable }}
            />

            <div className="relative mx-auto flex max-w-lg flex-col items-center text-center md:max-w-2xl lg:max-w-4xl">
                <div
                    className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-opacity-10 backdrop-blur-sm md:h-20 md:w-20"
                    style={{ backgroundColor: `color-mix(in srgb, ${themeColorVariable} 12%, transparent)` }}
                >
                    <Icon
                        className="h-8 w-8 md:h-10 md:w-10"
                        style={{ color: themeColorVariable }}
                    />
                </div>

                <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-neutral-900 md:text-5xl lg:text-6xl dark:text-white">
                    {title}
                </h1>

                <p className="mb-8 text-lg font-medium text-neutral-600 dark:text-neutral-300">
                    {subtitle}
                </p>

                <HeroCTA themeColorVariable={themeColorVariable} />
            </div>
        </section>
    );
}
