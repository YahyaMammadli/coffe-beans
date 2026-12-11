"use client";

import { Button } from "@/components/ui/button";
import useCartStore from "@/shared/store/cart.store";
import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";

export default function Cart() {
  const { items, setQuantity, clear } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="mt-10 text-center">
        <p className="text-white/70">Корзина пуста</p>
        <Button variant="primary" size="lg" className="mt-4" nativeButton={false} render={<Link href="/menu" />}>
          Перейти в меню
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-10 max-w-3xl">
      <ul className="divide-y divide-white/20 border-y border-white/20">
        {items.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
            <div>
              <p className="font-playfair text-xl">{item.name}</p>
              <p className="text-sm text-white/60">${item.price.toFixed(2)} за штуку</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="text-foreground" aria-label={`Убрать один ${item.name}`} onClick={() => setQuantity(item.id, item.quantity - 1)}>
                <MinusIcon />
              </Button>
              <span className="w-6 text-center">{item.quantity}</span>
              <Button variant="outline" size="icon" className="text-foreground" aria-label={`Добавить один ${item.name}`} onClick={() => setQuantity(item.id, item.quantity + 1)}>
                <PlusIcon />
              </Button>
              <span className="w-20 text-right font-playfair">${(item.price * item.quantity).toFixed(2)}</span>
              <Button variant="destructive" size="icon" aria-label={`Удалить ${item.name}`} onClick={() => setQuantity(item.id, 0)}>
                <Trash2Icon />
              </Button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between">
        <Button variant="outline" className="text-foreground" onClick={clear}>
          Очистить корзину
        </Button>
        <p className="font-playfair text-2xl">Итого: ${total.toFixed(2)}</p>
      </div>
    </div>
  );
}
