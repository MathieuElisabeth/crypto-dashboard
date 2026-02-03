import Image from "next/image";
import { http } from "./lib/api";
import Link from "next/link";

const COINS_IDS_IMAGES: Record<string, string> = {
  bitcoin: "1",
  ethereum: "279",
  dogecoin: "5",
  cardano: "975",
  solana: "4128",
};

export default async function Home() {
  const data = await http(
    "/simple/price?vs_currencies=usd&ids=bitcoin%2Cethereum%2Cdogecoin%2Ccardano%2Csolana&include_24hr_change=true",
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl">
          Crypto Dashboard
        </h1>
        <div className="mt-10 w-full">
          {Object.entries(data).map(([key, value]) => (
            <Link
              key={key}
              href={`/coins/${key}`}
              className="mb-6 flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-100 p-4 dark:border-zinc-700 dark:bg-zinc-900"
            >
              <div className="flex items-center">
                <Image
                  src={`https://coin-images.coingecko.com/coins/images/${COINS_IDS_IMAGES[key]}/large/${key}.png`}
                  alt={key}
                  width={32}
                  height={32}
                  className="mr-4"
                />
                <span className="text-lg font-medium text-zinc-900 dark:text-white">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </span>
              </div>
              <div className="text-right">
                <span className="text-lg font-medium text-zinc-900 dark:text-white">
                  ${value.usd.toLocaleString()}
                </span>
                <br />
                <span
                  className={`text-sm font-medium ${
                    value.usd_24h_change >= 0
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {value.usd_24h_change.toFixed(2)}%
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
