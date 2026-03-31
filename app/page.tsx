import Link from "next/link";
import { categories } from "@/config/categories";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-neutral-50 dark:bg-neutral-900">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">HonestPicks Pilot</h1>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">Select a category to view the landing page (simulation of QR scan)</p>
        </div>

        <div className="grid gap-4">
          {Object.values(categories).map((cat) => (
            <Link
              key={cat.id}
              href={`/${cat.id}`}
              className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-neutral-200 hover:border-neutral-300 transition-colors dark:bg-neutral-800 dark:border-neutral-700"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mr-4"
                style={{ backgroundColor: `color-mix(in srgb, ${cat.themeColorVariable} 12%, transparent)` }}
              >
                <cat.icon className="w-5 h-5" style={{ color: cat.themeColorVariable }} />
              </div>
              <span className="font-semibold text-neutral-800 dark:text-neutral-200 capitalize">{cat.id}</span>
            </Link>
          ))}
        </div>

        <div className="text-center text-xs text-neutral-400">
          <p>For testing purposes only.</p>
        </div>
      </div>
    </main>
  );
}
