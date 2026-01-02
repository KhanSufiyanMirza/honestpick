import { cn } from "@/lib/utils";

interface StorySectionProps {
    author: string;
    role: string;
    content: string;
    themeColorVariable: string;
    avatar?: string;
    className?: string;
}

export function StorySection({ author, role, content, themeColorVariable, avatar, className }: StorySectionProps) {
    return (
        <section className={cn("px-6 py-8 md:py-12", className)}>
            <div className="mx-auto max-w-lg rounded-2xl bg-neutral-50 p-6 md:max-w-3xl md:p-10 dark:bg-neutral-900">
                <div className="flex flex-col gap-4 md:flex-row md:gap-6">
                    <div className="flex items-center gap-4 md:items-start">
                        <div
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-lg font-bold text-white shadow-sm md:h-16 md:w-16 md:text-xl"
                            style={{ backgroundColor: themeColorVariable }}
                        >
                            {avatar ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={avatar} alt={author} className="h-full w-full rounded-full object-cover" />
                            ) : (
                                author.charAt(0)
                            )}
                        </div>
                        <div className="md:hidden">
                            <h3 className="font-bold text-neutral-900 dark:text-white">{author}</h3>
                            <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">{role}</p>
                        </div>
                    </div>

                    <div className="flex-1">
                        <div className="hidden md:block mb-2">
                            <h3 className="font-bold text-neutral-900 dark:text-white">{author}</h3>
                            <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">{role}</p>
                        </div>
                        <p className="text-neutral-700 leading-relaxed dark:text-neutral-300">
                            &ldquo;{content}&rdquo;
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
