import { Info } from "lucide-react";

export function Trust() {
    return (
        <section className="px-6 py-8">
            <div className="mx-auto max-w-lg rounded-xl bg-neutral-50 p-4 text-center md:max-w-2xl dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800">
                <div className="mb-2 flex justify-center">
                    <Info className="h-5 w-5 text-neutral-400" />
                </div>
                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                    You scanned a QR code from one of our delivery partners. We&apos;ve curated these recommendations to save you time.
                </p>
            </div>
        </section>
    );
}
