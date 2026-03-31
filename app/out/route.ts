import { redirect } from "next/navigation";
import { NextRequest } from "next/server";
import { categories } from "@/config/categories";
import { trackClick, extractRequestMeta } from "@/lib/track";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const categoryId = searchParams.get("category");
    const itemId = searchParams.get("item");
    const partnerId = searchParams.get("partner_id");

    if (!categoryId || !itemId) {
        return redirect("/");
    }

    const category = categories[categoryId];
    if (!category) {
        return redirect("/");
    }

    const item = category.recommendations.find((rec) => rec.id === itemId);
    if (!item) {
        return redirect(`/${categoryId}`);
    }

    const meta = extractRequestMeta(request.headers);

    trackClick({
        category: categoryId,
        item_id: itemId,
        partner_id: partnerId || null,
        target_url: item.affiliateUrl,
        ...meta,
    });

    return redirect(item.affiliateUrl);
}
