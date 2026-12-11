import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const facts = [
  { value: "2015", label: "год открытия" },
  { value: "16", label: "напитков в меню" },
  { value: "100%", label: "свежая обжарка" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#1e1612] px-6 pt-32 pb-16 text-white lg:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm tracking-widest text-[#F9C06A] uppercase">О нас</p>
          <h1 className="mt-3 font-playfair text-4xl lg:text-5xl">Кофе, ради которого хочется проснуться</h1>
          <p className="mt-6 text-white/80">
            Bean Scene начиналась как маленькая кофейня на углу. Мы сами выбираем зёрна у фермеров,
            обжариваем их небольшими партиями и готовим каждый напиток так, как пили бы сами.
          </p>
          <p className="mt-4 text-white/80">
            Заходите на эспрессо по пути на работу или оставайтесь на латте с десертом. Мы рады всем.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {facts.map((fact) => (
              <div key={fact.label} className="border border-white/20 p-4">
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-playfair text-3xl text-[#F9C06A]">{fact.value}</dd>
                <dd className="mt-1 text-sm text-white/60">{fact.label}</dd>
              </div>
            ))}
          </dl>
          <Button variant="primary" size="lg" className="mt-8" nativeButton={false} render={<Link href="/menu" />}>
            Посмотреть меню
          </Button>
        </div>
        <Image src="/coffee_image.png" alt="Чашка кофе" width={600} height={600} className="mx-auto h-auto w-full max-w-md" />
      </div>
    </main>
  );
}
