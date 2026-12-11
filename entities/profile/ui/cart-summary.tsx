"use client";

import { Button } from "@/components/ui/button";
import useCartStore from "@/shared/store/cart.store";
import Link from "next/link";

export function CartSummary() {
  const items = useCartStore((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (count === 0) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-white/70">Корзина пуста</p>
        <Button variant="primary" nativeButton={false} render={<Link href="/menu" />}>
          Перейти в меню
        </Button>
      </div>
    );
  }

  return (
    <div>
      <ul className="space-y-1 text-sm">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4">
            <span>{item.name} × {item.quantity}</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-4">
        <p className="font-playfair text-xl">Итого: ${total.toFixed(2)}</p>
        <Button variant="primary" nativeButton={false} render={<Link href="/cart" />}>
          Открыть корзину
        </Button>
      </div>
    </div>
  );
}
