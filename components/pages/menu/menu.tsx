import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { coffee } from "@/mock/coffee";

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-[#1e1612] px-6 pt-28 pb-16 text-white lg:px-10">
      <h1 className="text-center font-playfair text-4xl">Menu</h1>
      <div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coffee.map((item) => (
          <article key={item.id} className="flex flex-col border border-white/20 p-5">
            <h2 className="font-playfair text-2xl">{item.name}</h2>
            <p className="text-sm text-white/60">{item.subcategory}</p>
            <p className="mt-3 flex-1 text-sm text-white/80">{item.description}</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-playfair text-xl">${item.base_price.toFixed(2)}</span>
              <AddToCartButton
                product={{ id: item.id, name: item.name, price: item.base_price }}
                disabled={!item.in_stock}
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
