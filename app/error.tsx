"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.log("error: ", error.message);
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="max-w-md w-full border-destructive">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertCircle /> Error
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Oops! An error occurred: {error.message}
          </p>
          <Button onClick={() => reset()} className="w-full">
            Retry
          </Button>
          <Button
            variant="outline"
            className="w-full mt-2"
            onClick={() => (window.location.href = "/")}
          >
            Go Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
