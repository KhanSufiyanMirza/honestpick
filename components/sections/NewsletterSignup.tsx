"use client";

import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

interface NewsletterSignupProps {
    publicationName: string;
    themeColorVariable: string;
    className?: string;
}

export function NewsletterSignup({ publicationName, themeColorVariable, className }: NewsletterSignupProps) {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage("");

        try {
            const { error } = await supabase
                .from('newsletter_subscribers')
                .insert({ email });

            if (error) {
                if (error.code === '23505') { // Unique violation
                    setMessage("You're already subscribed!");
                } else {
                    setMessage("Something went wrong. Please try again.");
                    console.error(error);
                }
                return;
            }

            setIsSubmitted(true);
        } catch (error) {
            setMessage("Something went wrong. Please try again.");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className={cn("px-6 py-12 md:py-20", className)}>
            <div className="mx-auto max-w-lg overflow-hidden rounded-2xl bg-neutral-900 p-8 text-center shadow-xl md:max-w-2xl dark:bg-neutral-800">
                <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                    <Mail className="h-6 w-6" />
                </div>

                <h2 className="mb-3 text-2xl font-bold text-white">
                    Join {publicationName}
                </h2>
                <p className="mb-8 text-neutral-400">
                    Want more finds like this? Join our newsletter for one curated tip per week.
                </p>

                {isSubmitted ? (
                    <div className="flex justify-center items-center gap-2 p-4 rounded-xl bg-white/5 text-emerald-400 font-medium animate-in fade-in zoom-in">
                        <CheckCircle className="h-5 w-5" />
                        <span>You&apos;re in! Check your inbox soon.</span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:flex-row">
                        <div className="flex-1 flex flex-col gap-2">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                disabled={isLoading}
                                className="w-full rounded-xl bg-white/10 px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-50"
                            />
                            {message && <p className="text-sm text-red-400 px-1">{message}</p>}
                        </div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{ backgroundColor: themeColorVariable }}
                            className="h-[52px] rounded-xl px-6 font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
                        >
                            {isLoading ? 'Joining...' : 'Join Free'}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}
