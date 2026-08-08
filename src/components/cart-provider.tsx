"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CatalogueItem } from "@/lib/data";
type Line = { product: CatalogueItem; quantity: number };
type CartValue = {
  lines: Line[];
  count: number;
  add: (p: CatalogueItem) => void;
  setQuantity: (slug: string, n: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};
const CartContext = createContext<CartValue | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("yasin-cart-v2");
      if (saved) { const parsed=JSON.parse(saved); if(Array.isArray(parsed)){
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLines(parsed.filter((line):line is Line=>Boolean(line?.product?.slug)&&Number(line?.quantity)>0));
      } }
    } catch {
      localStorage.removeItem("yasin-cart-v2");
    } finally {
      setReady(true);
    }
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("yasin-cart-v2", JSON.stringify(lines));
  }, [lines, ready]);
  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      add: (p: CatalogueItem) =>
        setLines((old) => {
          const hit = old.find((x) => x.product.slug === p.slug);
          return hit
            ? old.map((x) =>
                x.product.slug === p.slug
                  ? { ...x, quantity: x.quantity + 1 }
                  : x,
              )
            : [...old, { product: p, quantity: p.minOrder || 1 }];
        }),
      setQuantity: (slug: string, n: number) =>
        setLines((old) =>
          old.map((x) =>
            x.product.slug === slug ? { ...x, quantity: Math.max(1, n) } : x,
          ),
        ),
      remove: (slug: string) =>
        setLines((old) => old.filter((x) => x.product.slug !== slug)),
      clear: () => setLines([]),
    }),
    [lines],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be inside CartProvider");
  return value;
}
