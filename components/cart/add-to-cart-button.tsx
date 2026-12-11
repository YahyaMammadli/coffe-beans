"use client";

import { Button } from "@/components/ui/button";
import useCartStore, { type Product } from "@/shared/store/cart.store";

export function AddToCartButton({ product, disabled, className }: { product: Product; disabled?: boolean; className?: string }) {
  const add = useCartStore((state) => state.add);
  const quantity = useCartStore((state) => state.items.find((item) => item.id === product.id)?.quantity ?? 0);

  return (
    <Button variant="primary" size="lg" className={className} disabled={disabled} onClick={() => add(product)}>
      {disabled ? "Нет в наличии" : quantity ? `В корзине: ${quantity} · ещё` : "В корзину"}
    </Button>
  );
}
