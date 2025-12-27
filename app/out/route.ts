import { redirect } from "next/navigation";
import { NextRequest } from "next/server";
import { categories } from "@/config/categories";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const categoryId = searchParams.get("category");
    const itemId = searchParams.get("item");
    const partnerId = searchParams.get("partner_id");

    // 1. Validation
    if (!categoryId || !itemId) {
        // Missing params, redirect to home
        return redirect("/");
    }

    const category = categories[categoryId];
    if (!category) {
        return redirect("/");
    }

    const item = category.recommendations.find((rec) => rec.id === itemId);
    if (!item) {
        // INVALID ITEM
        return redirect(`/${categoryId}`);
    }

    // 2. Logging / Analytics (Simulation)
    // In a real app, you'd await a database call or analytics event here
    console.log(`[REDIRECT_CLICK] Partner: ${partnerId || 'organic'} | Category: ${categoryId} | Item: ${itemId} | Target: ${item.affiliateUrl}`);

    // 3. Execute Redirect
    // Using 307 Temporary Redirect to preserve method and ensure we keep tracking hits logic if we change it later
    return redirect(item.affiliateUrl);
}
