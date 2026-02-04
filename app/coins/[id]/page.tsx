import { http } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";

type Data = {
  market_data: {
    current_price: { usd: number };
    high_24h: { usd: number };
    low_24h: { usd: number };
  };
  image: { small: string };
};

export default async function CoinPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const data = await http<Data>(
    `/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`,
  );

  const market = data.market_data;

  return (
    <div className="container mx-auto py-10 px-4 max-w-2xl">
      <Link href="/">
        <Button variant="ghost" className="mb-6 -ml-4">
          <ChevronLeft className="mr-2 h-4 w-4" /> Back
        </Button>
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <Image
          src={data.image.small}
          alt={id}
          width={48}
          height={48}
          className="w-12 h-12"
        />
        <h1 className="text-4xl font-bold capitalize">{id}</h1>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Current Price</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-mono font-bold">
              ${market.current_price.usd.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground uppercase">
                High (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-semibold text-green-600">
                ${market.high_24h.usd.toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground uppercase">
                Low (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-semibold text-red-600">
                ${market.low_24h.usd.toLocaleString()}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
