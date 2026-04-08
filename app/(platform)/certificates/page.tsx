import Link from "next/link";
import { Award, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Certificates",
};

export default function CertificatesPage() {
  return (
    <div className="w-full max-w-none">
      <h1 className="font-heading text-foreground mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
        Certificates
      </h1>
      <p className="text-muted-foreground mb-10 max-w-2xl text-sm leading-relaxed">
        Certificates are issued when you complete all lessons and projects in a
        path, with each lesson&apos;s assessment passed at 80% or higher.
      </p>

      <Card className="mb-8 border-dashed">
        <CardHeader>
          <div className="flex items-start gap-3">
            <span className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-xl">
              <Award className="size-7" aria-hidden />
            </span>
            <div>
              <CardTitle className="text-lg">How you earn one</CardTitle>
              <CardDescription className="mt-1 leading-relaxed">
                Pass every lesson assessment (≥ 80%), complete required projects,
                and we generate a verifiable credential for your portfolio.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Your credentials</CardTitle>
          <CardDescription>
            Example empty state — connect your backend to list issued
            certificates.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-muted-foreground flex flex-col items-center gap-4 py-12 text-center text-sm">
          <CheckCircle2 className="text-muted-foreground/50 size-12" aria-hidden />
          <p>
            No certificates yet. Finish a full course path with passing scores to
            unlock your first credential.
          </p>
          <Button render={<Link href="/courses" />}>Go to courses</Button>
        </CardContent>
      </Card>
    </div>
  );
}
