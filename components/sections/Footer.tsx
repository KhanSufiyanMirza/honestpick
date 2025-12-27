import Link from "next/link";

interface FooterProps {
    disclaimer: string;
}

export function Footer({ disclaimer }: FooterProps) {
    return (
        <footer className="border-t border-neutral-100 bg-neutral-50 py-12 px-6 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="mx-auto max-w-lg text-center md:max-w-2xl">
                <p className="mb-4 text-xs text-neutral-500">
                    Transparency: {disclaimer}
                </p>
                <p className="text-xs text-neutral-400">
                    &copy; {new Date().getFullYear()} HonestPicks. Not affiliated with any specific delivery brand.
                </p>
                <div className="mt-4 flex justify-center gap-4">
                    <Link href="/privacy" className="text-xs text-neutral-400 hover:text-neutral-600">Privacy Policy</Link>
                    <Link href="/terms" className="text-xs text-neutral-400 hover:text-neutral-600">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
