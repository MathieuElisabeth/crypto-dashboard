import { http } from "@/app/lib/api";
import Image from "next/image";

const CoinPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  console.log("ID:", id);
  const data = await http(
    `/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`,
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl">
          {data.name} ({data.symbol.toUpperCase()})
        </h1>
        <div className="mt-10 w-full">
          <div className="mb-6 flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-100 p-4 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="flex items-center">
              <Image
                src={data.image.large}
                alt={data.name}
                width={32}
                height={32}
                className="mr-4"
              />
              <span className="text-lg font-medium text-zinc-900 dark:text-white">
                {data.name}
              </span>
            </div>
            <div className="text-right">
              <span className="text-lg font-medium text-zinc-900 dark:text-white">
                ${data.market_data.current_price.usd.toLocaleString()}
              </span>
              <br />
              <span
                className={`text-sm font-medium ${
                  data.market_data.price_change_percentage_24h >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {data.market_data.price_change_percentage_24h.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CoinPage;
