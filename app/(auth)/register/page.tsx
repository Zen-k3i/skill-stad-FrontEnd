import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = {
  title: "Create account",
};

export default function RegisterPage() {
  return (
    <div className="bg-muted/30 flex min-h-dvh flex-1 flex-col items-center justify-center px-4 py-16">
      <div className="mb-8 text-center">
        <Link
          href="/"
          className="text-foreground inline-flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="bg-primary/15 text-primary flex size-10 items-center justify-center rounded-xl">
            <GraduationCap className="size-6" aria-hidden />
          </span>
          Skill-Stad
        </Link>
      </div>
      <Card className="w-full max-w-md shadow-md">
        <CardHeader>
          <CardTitle className="font-heading text-2xl">Create your account</CardTitle>
          <CardDescription>
            Start with a skill path — assessments and certificates unlock as you
            progress.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" action="#" method="post">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Jamie Lee"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@school.edu"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                aria-describedby="password-hint"
              />
              <p id="password-hint" className="text-muted-foreground text-xs">
                At least 8 characters.
              </p>
            </div>
            <Button type="submit" className="w-full">
              Create account
            </Button>
          </form>
          <p className="text-muted-foreground mt-6 text-center text-sm">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-primary font-medium underline-offset-4 hover:underline"
            >
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
