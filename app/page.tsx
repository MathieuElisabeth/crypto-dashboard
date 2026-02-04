import { http } from "@/lib/api";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CoinData {
  [key: string]: {
    usd: number;
    usd_24h_change: number;
  };
}

const COINS_IDS_IMAGES: Record<string, string> = {
  bitcoin: "1",
  ethereum: "279",
  dogecoin: "5",
  cardano: "975",
  solana: "4128",
};

const COINS = ["bitcoin", "ethereum", "dogecoin", "cardano", "solana"];

export default async function Home() {
  const data: CoinData = await http(
    `/simple/price?vs_currencies=usd&ids=${COINS.join(",")}&include_24hr_change=true`,
  );

  return (
    <div className="container mx-auto py-10 px-4 md:px-0">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight flex items-center gap-2">
          <TrendingUp className="h-8 w-8 text-primary" />
          CryptoDash
        </h1>
        <p className="text-muted-foreground mt-2">
          Real-time USD prices and 24h change for a curated set of coins.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Market overview</CardTitle>
          <CardDescription>Click a coin to see details.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Price (USD)</TableHead>
                <TableHead className="text-right">Change (24h)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {COINS.map((id) => {
                const coin = data[id];
                const isPositive = coin.usd_24h_change > 0;

                return (
                  <TableRow key={id} className="cursor-pointer">
                    <TableCell>
                      <Link
                        href={`/coins/${id}`}
                        className=" font-bold capitalize text-sm text-primary hover:underline flex items-center gap-2"
                      >
                        <Avatar>
                          <AvatarImage
                            src={`https://coin-images.coingecko.com/coins/images/${COINS_IDS_IMAGES[id]}/large/${id}.png`}
                          />
                          <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        {id}
                      </Link>
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${coin.usd.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={isPositive ? "high" : "low"}
                        className="gap-1"
                      >
                        {isPositive ? (
                          <ArrowUpRight size={14} />
                        ) : (
                          <ArrowDownRight size={14} />
                        )}
                        {coin.usd_24h_change.toFixed(2)}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
