import { Suspense } from "react";
import { notFound } from "next/navigation";
import { categories } from "@/config/categories";
import { Hero } from "@/components/sections/Hero";

import { StorySection } from "@/components/sections/StorySection";
import { ValuePoints } from "@/components/sections/ValuePoints";
import { RecommendationGrid } from "@/components/sections/RecommendationGrid";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";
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
        title: `${category.title} | ${category.publicationName || 'HonestPicks'}`,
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
            {/* 
        Publication Name / Brand Header could go here 
        For now we rely on the Hero title style 
      */}



            <Hero
                title={categoryConfig.title}
                subtitle={categoryConfig.subtitle}
                Icon={categoryConfig.icon}
                themeColorVariable={categoryConfig.themeColorVariable}
            />

            {categoryConfig.story && (
                <StorySection
                    author={categoryConfig.story.author}
                    role={categoryConfig.story.role}
                    content={categoryConfig.story.content}
                    avatar={categoryConfig.story.avatar}
                    themeColorVariable={categoryConfig.themeColorVariable}
                />
            )}

            <section id="recommendations" className="px-6 pb-12 md:pb-24">
                <div className="mx-auto max-w-lg space-y-8 md:max-w-4xl lg:max-w-6xl">

                    {/* Transparency Note - Moved here for better trust context before shopping */}
                    <div className="rounded-xl border border-neutral-100 bg-neutral-50 p-4 text-center text-xs text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/50">
                        <p>We independently research every product. We may earn a commission when you buy through our links.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
                        <h2 className="text-xl font-bold uppercase tracking-widest text-neutral-400">
                            The Curated List
                        </h2>
                        <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
                    </div>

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
                className="bg-white border-t border-neutral-100 dark:bg-black dark:border-neutral-900"
            />

            <NewsletterSignup
                publicationName={categoryConfig.publicationName || 'HonestPicks'}
                themeColorVariable={categoryConfig.themeColorVariable}
                className="bg-neutral-50 dark:bg-neutral-900"
            />

            <Footer disclaimer={categoryConfig.disclaimer} />
        </main>
    );
}
