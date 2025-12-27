import { LucideIcon, Activity, Heart, Dog, Coins } from "lucide-react";

export interface CategoryConfig {
    id: string;
    title: string;
    subtitle: string;
    heroImage: string; // Placeholder for now, or use a solid color/gradient
    primaryColor: string; // tailwind color class e.g., 'text-fitness' which maps to 'text-emerald-500' via var
    themeColorVariable: string; // The CSS variable name e.g., 'var(--color-fitness)'
    icon: any; // Lucide Icon component
    valuePoints: {
        title: string;
        description: string;
        iconName: string; // We'll map this string to an actual icon component in the UI if needed
    }[];
    recommendations: {
        id: string;
        title: string;
        description: string;
        image: string;
        affiliateUrl: string; // This will be hidden behind the redirect
        rating: number;
        reviews: number;
    }[];
    disclaimer: string;
}

export const categories: Record<string, CategoryConfig> = {
    fitness: {
        id: "fitness",
        title: "Crush Your Fitness Goals",
        subtitle: "Top-rated gear and supplements, delivered in minutes.",
        heroImage: "/images/fitness-hero.jpg",
        primaryColor: "text-emerald-500", // Fallback/Utility
        themeColorVariable: "var(--color-fitness)",
        icon: Activity,
        valuePoints: [
            {
                title: "Verified Quality",
                description: "We only partner with brands that have tested and proven results.",
                iconName: "ShieldCheck",
            },
            {
                title: "Lightning Delivery",
                description: "Get your essentials before your workout starts.",
                iconName: "Zap",
            },
            {
                title: "Expert Curated",
                description: "Selection approved by certified trainers and nutritionists.",
                iconName: "Award",
            },
        ],
        recommendations: [
            {
                id: "protein-powder-1",
                title: "Optimum Gold Standard Whey",
                description: "24g of protein per serving to help build and maintain muscle.",
                image: "https://placehold.co/600x400/10b981/ffffff?text=Protein+Powder",
                affiliateUrl: "https://example.com/protein",
                rating: 4.8,
                reviews: 1250,
            },
            {
                id: "yoga-mat-1",
                title: "Premium Non-Slip Yoga Mat",
                description: "Eco-friendly material with superior grip for all yoga practices.",
                image: "https://placehold.co/600x400/10b981/ffffff?text=Yoga+Mat",
                affiliateUrl: "https://example.com/mat",
                rating: 4.9,
                reviews: 850,
            },
            {
                id: "dumbbells-adj",
                title: "Adjustable Dumbbell Set",
                description: "Space-saving solution offering 5-52 lbs adjustment per hand.",
                image: "https://placehold.co/600x400/10b981/ffffff?text=Dumbbells",
                affiliateUrl: "https://example.com/dumbbells",
                rating: 4.7,
                reviews: 2100,
            },
            {
                id: "smart-bottle",
                title: "HydrateSpark Pro",
                description: "Smart water bottle that tracks intake and glows to remind you to drink.",
                image: "https://placehold.co/600x400/10b981/ffffff?text=Smart+Bottle",
                affiliateUrl: "https://example.com/bottle",
                rating: 4.5,
                reviews: 600,
            },
        ],
        disclaimer: "We may earn a commission when you buy through our links.",
    },
    beauty: {
        id: "beauty",
        title: "Glow Up, Fast",
        subtitle: "Viral beauty trends and essentials at your doorstep.",
        heroImage: "/images/beauty-hero.jpg",
        primaryColor: "text-pink-500",
        themeColorVariable: "var(--color-beauty)",
        icon: Heart,
        valuePoints: [
            {
                title: "Authentic Products",
                description: "100% genuine products directly from authorized distributors.",
                iconName: "CheckCircle",
            },
            {
                title: "Trending Now",
                description: "Curated selection of what's hot on social media right now.",
                iconName: "Flame",
            },
        ],
        recommendations: [
            {
                id: "serum-c",
                title: "Vitamin C Radiance Serum",
                description: "Brighten your skin tone and reduce signs of aging.",
                image: "https://placehold.co/600x400/ec4899/ffffff?text=Serum",
                affiliateUrl: "https://example.com/serum",
                rating: 4.7,
                reviews: 3200,
            },
            {
                id: "face-mask-hydro",
                title: "Hydro-Boost Gel Mask",
                description: "Deep hydration treatment for glowing, plump skin in minutes.",
                image: "https://placehold.co/600x400/ec4899/ffffff?text=Face+Mask",
                affiliateUrl: "https://example.com/mask",
                rating: 4.8,
                reviews: 1500,
            },
            {
                id: "lip-gloss-trio",
                title: "Plumping Lip Gloss Trio",
                description: "High-shine finish with a non-sticky formula in three shades.",
                image: "https://placehold.co/600x400/ec4899/ffffff?text=Lip+Gloss",
                affiliateUrl: "https://example.com/gloss",
                rating: 4.6,
                reviews: 890,
            },
        ],
        disclaimer: "We may earn a commission when you buy through our links.",
    },
    pets: {
        id: "pets",
        title: "Pamper Your Furry Friend",
        subtitle: "Premium nutrition and toys for happy pets.",
        heroImage: "/images/pets-hero.jpg",
        primaryColor: "text-amber-500",
        themeColorVariable: "var(--color-pets)",
        icon: Dog,
        valuePoints: [
            {
                title: "Vet Approved",
                description: "Nutrition choices approved by veterinary professionals.",
                iconName: "Stethoscope",
            },
        ],
        recommendations: [
            {
                id: "dog-food-premium",
                title: "Grain-Free Dog Food",
                description: "All-natural ingredients for optimal health and vitality.",
                image: "https://placehold.co/600x400/f59e0b/ffffff?text=Dog+Food",
                affiliateUrl: "https://example.com/dogfood",
                rating: 4.8,
                reviews: 500,
            },
            {
                id: "cat-toy-interactive",
                title: "Laser Chase Toy",
                description: "Automatic laser toy to keep your cat entertained for hours.",
                image: "https://placehold.co/600x400/f59e0b/ffffff?text=Cat+Toy",
                affiliateUrl: "https://example.com/toy",
                rating: 4.5,
                reviews: 320,
            },
            {
                id: "pet-bed-ortho",
                title: "Orthopedic Memory Foam Bed",
                description: "Supportive sleeping comfort for older or active pets.",
                image: "https://placehold.co/600x400/f59e0b/ffffff?text=Pet+Bed",
                affiliateUrl: "https://example.com/bed",
                rating: 4.9,
                reviews: 1100,
            },
        ],
        disclaimer: "We may earn a commission when you buy through our links.",
    },
    wealth: {
        id: "wealth",
        title: "Invest in Your Future",
        subtitle: "Books and tools to master your personal finance.",
        heroImage: "/images/wealth-hero.jpg",
        primaryColor: "text-blue-500",
        themeColorVariable: "var(--color-wealth)",
        icon: Coins,
        valuePoints: [
            {
                title: "Expert Knowledge",
                description: "Curated resources from top financial experts.",
                iconName: "BookOpen",
            },
        ],
        recommendations: [
            {
                id: "book-finance",
                title: "The Psychology of Money",
                description: "Timeless lessons on wealth, greed, and happiness.",
                image: "https://placehold.co/600x400/3b82f6/ffffff?text=Finance+Book",
                affiliateUrl: "https://example.com/book",
                rating: 4.9,
                reviews: 15000,
            },
            {
                id: "planner-budget",
                title: "Smart Budget Planner",
                description: "Undated financial organizer to track income, debt, and savings.",
                image: "https://placehold.co/600x400/3b82f6/ffffff?text=Budget+Planner",
                affiliateUrl: "https://example.com/planner",
                rating: 4.7,
                reviews: 2400,
            },
            {
                id: "course-investing",
                title: "Stock Market 101 Course",
                description: "Complete beginner's guide to understanding the stock market.",
                image: "https://placehold.co/600x400/3b82f6/ffffff?text=Online+Course",
                affiliateUrl: "https://example.com/course",
                rating: 4.6,
                reviews: 550,
            },
        ],
        disclaimer: "We may earn a commission when you buy through our links.",
    },
};
