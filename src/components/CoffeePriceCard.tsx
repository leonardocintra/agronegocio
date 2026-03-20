import { CoffeePrice } from "@/lib/coffee-api";

interface Props {
  data: CoffeePrice;
}

export default function CoffeePriceCard({ data }: Props) {
  const isPositive = data.change > 0;

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Mercado
          </h3>
          <p className="text-xl font-bold text-coffee-espresso dark:text-coffee-foam">
            {data.name}
          </p>
        </div>
        <div className="p-2 bg-coffee-foam dark:bg-coffee-bean rounded-lg">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-coffee-espresso dark:text-coffee-foam"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
            <line x1="6" x2="14" y1="2" y2="2" />
          </svg>
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
          U$ {data.price.toFixed(2)}
        </p>
        <div className="flex items-center gap-1.5">
          <span
            className={`text-sm font-semibold px-2 py-0.5 rounded-full ${
              isPositive
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
            }`}
          >
            {isPositive ? "+" : ""}
            {data.change.toFixed(2)}%
          </span>
          <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">
            nas últimas 24h
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800">
        <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">
          Última atualização: {new Date(data.lastUpdated).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
