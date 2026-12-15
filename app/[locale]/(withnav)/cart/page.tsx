import Cart from "@/components/pages/cart/cart";

export const metadata = {
  title: "Coffee Shop | Cart",
  description: "Cart Page",
};

export default function CartPage() {
  return (
    <main className="min-h-screen bg-[#1e1612] px-6 pt-28 pb-16 text-white">
      <h1 className="text-center font-playfair text-4xl">Корзина</h1>
      <Cart />
    </main>
  );
}
