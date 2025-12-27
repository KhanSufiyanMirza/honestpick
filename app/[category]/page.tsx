import { Suspense } from "react";
import { notFound } from "next/navigation";
import { categories } from "@/config/categories";
import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { ValuePoints } from "@/components/sections/ValuePoints";
import { RecommendationGrid } from "@/components/sections/RecommendationGrid";
import { Footer } from "@/components/sections/Footer";

export async function generateStaticParams() {
    return Object.keys(categories).map((category) => ({
        category,
    }));
}

export async function generateMetadata(props: { params: Promise<{ category: string }> }) {
    const params = await props.params;
    const category = categories[params.category];

    if (!category) {
        return {
            title: "Page Not Found",
        };
    }

    return {
        title: `${category.title} | HonestPicks`,
        description: category.subtitle,
    };
}

export async function generateViewport(props: { params: Promise<{ category: string }> }) {
    const params = await props.params;
    const category = categories[params.category];

    if (!category) return {};

    const colorMap: Record<string, string> = {
        fitness: "#10b981",
        beauty: "#ec4899",
        pets: "#f59e0b",
        wealth: "#3b82f6",
    };

    return {
        themeColor: colorMap[category.id] || "#000000",
    };
}

export default async function CategoryPage(props: {
    params: Promise<{ category: string }>;
}) {
    const params = await props.params;
    const categoryConfig = categories[params.category];

    if (!categoryConfig) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white dark:bg-black">
            <Trust />

            <Hero
                title={categoryConfig.title}
                subtitle={categoryConfig.subtitle}
                Icon={categoryConfig.icon}
                themeColorVariable={categoryConfig.themeColorVariable}
            />

            <section className="px-6 pb-12 md:pb-24">
                <div className="mx-auto max-w-lg space-y-6 md:max-w-4xl lg:max-w-6xl">
                    <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
                        Top Recommendations
                    </h2>
                    <Suspense fallback={<div className="h-32 rounded-xl bg-neutral-100 animate-pulse dark:bg-neutral-900" />}>
                        <RecommendationGrid
                            items={categoryConfig.recommendations}
                            categoryId={categoryConfig.id}
                            themeColorVariable={categoryConfig.themeColorVariable}
                        />
                    </Suspense>
                </div>
            </section>

            <ValuePoints
                points={categoryConfig.valuePoints}
                themeColorVariable={categoryConfig.themeColorVariable}
                className="bg-neutral-50 dark:bg-neutral-900/50"
            />

            <Footer disclaimer={categoryConfig.disclaimer} />
        </main>
    );
}
