import { LucideIcon, Activity, Heart, Dog, Coins } from "lucide-react";

export interface CategoryConfig {
    id: string;
    title: string;
    subtitle: string;
    publicationName: string; // e.g. "The Curated Fit"
    heroImage: string;
    primaryColor: string;
    themeColorVariable: string;
    icon: any;
    story: {
        author: string;
        role: string;
        content: string; // Markdown or raw text
        avatar?: string;
    };
    valuePoints: {
        title: string;
        description: string;
        iconName: string;
    }[];
    recommendations: {
        id: string;
        title: string;
        description: string;
        image: string;
        affiliateUrl: string;
        rating: number;
        reviews: number;
        whySelected: string; // "Why it's on the list" // Mandatory now
        features?: string[]; // Bullet points
        isEditorsPick?: boolean; // NEW
    }[];
    disclaimer: string;
}

export const categories: Record<string, CategoryConfig> = {
    fitness: {
        id: "fitness",
        publicationName: "The Curated Fit",
        title: "The 3 Best Home Gym Essentials for 2026", // Specific & Utility driven
        subtitle: "We tested 40+ products to find the few that actually save space and work.", // Process driven
        heroImage: "/images/fitness-hero.jpg",
        primaryColor: "text-emerald-500",
        themeColorVariable: "var(--color-fitness)",
        icon: Activity,
        story: {
            author: "Alex M.",
            role: "Certified Trainer",
            content: "I'm allergic to cheap gear that breaks in a month. I've personally used these three items with clients for over a year. They are the only things you actually need to start.",
        },
        valuePoints: [
            {
                title: "Manually Tested",
                description: "We bought and used every item on this list.",
                iconName: "ClipboardCheck", // Process
            },
            {
                title: "Space Efficient",
                description: "Must fit in a Brooklyn apartment closet to qualify.",
                iconName: "Maximize2",
            },
            {
                title: "Unbiased",
                description: "We are not paid by brands to feature these products.",
                iconName: "Shield",
            },
        ],
        recommendations: [
            {
                id: "resistance-bands",
                title: "Pro Resistance Bands Set",
                description: "Replaces a full dumbbell rack for $30.",
                image: "https://placehold.co/600x400/10b981/ffffff?text=Resistance+Bands",
                affiliateUrl: "https://example.com/bands",
                rating: 4.8,
                reviews: 3200,
                whySelected: "The only 'budget' gym gear that doesn't feel cheap. Snap-proof and comfortable handles.",
                features: [
                    "5 resistance levels (10-50lbs)",
                    "Snap-resistant natural latex",
                    "Includes door anchor & carry bag"
                ],
                isEditorsPick: true,
            },
            {
                id: "yoga-mat",
                title: "Premium Yoga Mat",
                description: "The foundation of every home gym.",
                image: "/images/products/yoga-mat-v2.jpg",
                affiliateUrl: "https://amzn.to/45lgmuA",
                rating: 4.8,
                reviews: 5000,
                whySelected: "It doesn't smell, it doesn't slip, and it saves your knees. Worth the slight premium over the cheap foam ones.",
                features: ["6mm High-Density Cushioning", "Double-sided Non-slip Texture", "Eco-Friendly TPE Material"]
            },
            {
                id: "dumbbells-adj",
                title: "Adjustable Dumbbell Set",
                description: "5 to 52 lbs in one compact unit.",
                image: "https://placehold.co/600x400/10b981/ffffff?text=Dumbbells",
                affiliateUrl: "https://example.com/dumbbells",
                rating: 4.7,
                reviews: 2100,
                whySelected: "Expensive upfront, but pays for itself in 4 months of cancelled gym fees.",
                features: ["Adjusts 5-52.5 lbs", "Rapid dial system", "Compact footprint"]
            },
        ],
        disclaimer: "We independently search for the best products. If you buy through our links, we may get a commission.",
    },
    beauty: {
        id: "beauty",
        publicationName: "Glow & Tell",
        title: "The 3 Viral Skincare Hits of 2026",
        subtitle: "We tested the TikTok trends. These are the only ones worth your money.",
        heroImage: "/images/beauty-hero.jpg",
        primaryColor: "text-pink-500",
        themeColorVariable: "var(--color-beauty)",
        icon: Heart,
        story: {
            author: "Sarah J.",
            role: "Beauty Editor",
            content: "I try 50+ products a month so you don't have to. Most are hype. These are the three empty bottles I actually repurchased this year.",
        },
        valuePoints: [
            {
                title: "Authentic Only",
                description: "Direct from authorized retailers. No sketchy marketplaces.",
                iconName: "CheckCircle",
            },
            {
                title: "Dermatologist Checked",
                description: "Ingredients reviewed for safety and efficacy.",
                iconName: "Microscope",
            },
            {
                title: "Cruelty Free",
                description: "We prioritize brands that do not test on animals.",
                iconName: "Heart",
            },
        ],
        recommendations: [
            {
                id: "serum-c",
                title: "Vitamin C Radiance Serum",
                description: "The brightness booster that clearly works.",
                image: "https://placehold.co/600x400/ec4899/ffffff?text=Serum",
                affiliateUrl: "https://example.com/serum",
                rating: 4.7,
                reviews: 3200,
                whySelected: "Visible brightness in 3 days. No sticky residue. Hits way above its price point.",
                isEditorsPick: true,
            },
            {
                id: "face-mask-hydro",
                title: "Hydro-Boost Gel Mask",
                description: "Instant glass-skin effect for dry days.",
                image: "https://placehold.co/600x400/ec4899/ffffff?text=Face+Mask",
                affiliateUrl: "https://example.com/mask",
                rating: 4.8,
                reviews: 1500,
                whySelected: "My Sunday ritual. Resets dry skin instantly.",
            },
            {
                id: "lip-gloss-trio",
                title: "Plumping Lip Gloss Trio",
                description: "High-shine without the sticky mess.",
                image: "https://placehold.co/600x400/ec4899/ffffff?text=Lip+Gloss",
                affiliateUrl: "https://example.com/gloss",
                rating: 4.6,
                reviews: 890,
                whySelected: "Actually plumps without burning. The neutral shades look good on everyone.",
            },
        ],
        disclaimer: "We independently search for the best products. If you buy through our links, we may get a commission.",
    },
    pets: {
        id: "pets",
        publicationName: "Paws & Play",
        title: "3 Vet-Approved Essentials",
        subtitle: "Simple swaps to improve your pet's health and happiness.",
        heroImage: "/images/pets-hero.jpg",
        primaryColor: "text-amber-500",
        themeColorVariable: "var(--color-pets)",
        icon: Dog,
        story: {
            author: "Dr. Ben",
            role: "Veterinarian",
            content: "I see too many pets with preventable issues. Good nutrition and enrichment are key. Here's what I recommend to my own patients.",
        },
        valuePoints: [
            {
                title: "Vet Approved",
                description: "Nutrition choices approved by veterinary professionals.",
                iconName: "Stethoscope",
            },
            {
                title: "Safe Materials",
                description: "Toys tested for durability and non-toxic materials.",
                iconName: "ShieldCheck",
            },
        ],
        recommendations: [
            {
                id: "dog-food-premium",
                title: "Grain-Free Dog Food",
                description: "Clean protein for sensitive stomachs.",
                image: "https://placehold.co/600x400/f59e0b/ffffff?text=Dog+Food",
                affiliateUrl: "https://example.com/dogfood",
                rating: 4.8,
                reviews: 500,
                whySelected: "Top tier ingredients without the markup. I feed this to my own retriever.",
                isEditorsPick: true,
            },
            {
                id: "cat-toy-interactive",
                title: "Laser Chase Toy",
                description: "Keeps indoor cats active automatically.",
                image: "https://placehold.co/600x400/f59e0b/ffffff?text=Cat+Toy",
                affiliateUrl: "https://example.com/toy",
                rating: 4.5,
                reviews: 320,
                whySelected: "Best way to prevent boredom when you're busy.",
            },
            {
                id: "pet-bed-ortho",
                title: "Orthopedic Memory Foam Bed",
                description: "Real joint support for older dogs.",
                image: "https://placehold.co/600x400/f59e0b/ffffff?text=Pet+Bed",
                affiliateUrl: "https://example.com/bed",
                rating: 4.9,
                reviews: 1100,
                whySelected: "It's literally human-grade mattress foam. Worth every penny for senior pets.",
            },
        ],
        disclaimer: "We independently search for the best products. If you buy through our links, we may get a commission.",
    },
    wealth: {
        id: "wealth",
        publicationName: "Smart Money Daily",
        title: "3 Tools to Master Money in 2026",
        subtitle: "Stop guessing. Start building wealth with these proven resources.",
        heroImage: "/images/wealth-hero.jpg",
        primaryColor: "text-blue-500",
        themeColorVariable: "var(--color-wealth)",
        icon: Coins,
        story: {
            author: "James T.",
            role: "Financial Planner",
            content: "Wealth isn't about timing the market, it's about time IN the market. These resources help you build the right habits.",
        },
        valuePoints: [
            {
                title: "Expert Knowledge",
                description: "Curated resources from top financial experts.",
                iconName: "BookOpen",
            },
            {
                title: "Proven Methods",
                description: "Strategies that have stood the test of time.",
                iconName: "TrendingUp",
            },
        ],
        recommendations: [
            {
                id: "book-finance",
                title: "The Psychology of Money",
                description: "The mindset shift that changes everything.",
                image: "https://placehold.co/600x400/3b82f6/ffffff?text=Finance+Book",
                affiliateUrl: "https://example.com/book",
                rating: 4.9,
                reviews: 15000,
                whySelected: "The only finance book you actually need to read. It's about behavior, not math.",
                isEditorsPick: true,
            },
            {
                id: "planner-budget",
                title: "Smart Budget Planner",
                description: "See where your money actually goes.",
                image: "https://placehold.co/600x400/3b82f6/ffffff?text=Budget+Planner",
                affiliateUrl: "https://example.com/planner",
                rating: 4.7,
                reviews: 2400,
                whySelected: "Digital apps are great, but writing it down changes how you spend.",
            },
            {
                id: "course-investing",
                title: "Stock Market 101 Course",
                description: "From 'confused' to 'investor' in 3 hours.",
                image: "https://placehold.co/600x400/3b82f6/ffffff?text=Online+Course",
                affiliateUrl: "https://example.com/course",
                rating: 4.6,
                reviews: 550,
                whySelected: "Skips the jargon. This is what they should teach in high school.",
            },
        ],
        disclaimer: "We independently search for the best products. If you buy through our links, we may get a commission.",
    },
};
