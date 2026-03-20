export interface CoffeePrice {
  id: string;
  name: string;
  price: number;
  change: number;
  lastUpdated: string;
}

export async function getCoffeePrices(): Promise<CoffeePrice[]> {
  // Simulating an API call
  return [
    {
      id: "arabica",
      name: "Café Arábica",
      price: 245.5,
      change: 1.25,
      lastUpdated: new Date().toISOString(),
    },
    {
      id: "robusta",
      name: "Café Robusta",
      price: 180.2,
      change: -0.45,
      lastUpdated: new Date().toISOString(),
    },
  ];
}
