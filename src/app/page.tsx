import { getCoffeePrices } from "@/lib/coffee-api";
import CoffeePriceCard from "@/components/CoffeePriceCard";

export default async function Home() {
  const prices = await getCoffeePrices();

  return (
    <main className="min-h-screen bg-background dark:bg-zinc-950 px-6 py-12 md:px-12 md:py-24">
      <div className="max-w-2xl mx-auto">
        <header className="mb-12">
          <div className="inline-block px-3 py-1 bg-coffee-latte/10 text-coffee-latte rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Preços de Commodity
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-coffee-espresso dark:text-zinc-50 tracking-tight leading-tight">
            Monitor do <br className="hidden md:block" />
            <span className="text-coffee-latte">Preço do Café</span>
          </h1>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 text-lg">
            Acompanhe o valor de mercado em tempo real para as principais variedades de café.
          </p>
        </header>

        <section className="grid gap-6">
          {prices.map((price) => (
            <CoffeePriceCard key={price.id} data={price} />
          ))}
        </section>

        <footer className="mt-16 text-center">
          <p className="text-sm text-zinc-400 dark:text-zinc-500 font-medium">
            Dados fornecidos pela simulação do agronegócio • 2026
          </p>
        </footer>
      </div>
    </main>
  );
}
