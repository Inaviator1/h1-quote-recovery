"use client";

import { useEffect, useState } from "react";
import { sanitizeShopName } from "@/lib/shop";

export function ShopBanner() {
  const [shop, setShop] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setShop(sanitizeShopName(params.get("shop") ?? undefined));
  }, []);

  if (!shop) return null;

  return (
    <p className="shop-bar">
      Prepared specifically for {shop} · Central Valley 30-Day Pilot
    </p>
  );
}
