"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  GraduationCap,
  Menu,
  Search,
  Smartphone,
  UserRound,
} from "lucide-react";

import { platformNav } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
      {platformNav.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "border border-primary/25 bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            <span className="flex-1">{item.label}</span>
            {item.badge != null ? (
              <Badge className="bg-primary text-primary-foreground h-6 min-w-6 justify-center px-1.5 text-xs">
                {item.badge}
              </Badge>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="bg-background flex h-dvh min-h-0 w-full flex-col overflow-hidden lg:flex-row">
      <aside
        className="border-border bg-sidebar text-sidebar-foreground hidden h-full min-h-0 w-64 shrink-0 flex-col overflow-y-auto border-r px-4 py-6 lg:flex"
        aria-label="Workspace"
      >
        <Link
          href="/dashboard"
          className="text-foreground mb-8 flex items-center gap-2 rounded-lg px-2 font-semibold tracking-tight"
        >
          <span className="bg-primary/15 text-primary flex size-10 items-center justify-center rounded-xl">
            <GraduationCap className="size-6" aria-hidden />
          </span>
          <span className="font-heading text-lg">Skill-Stad</span>
        </Link>
        <NavList />
        <div className="mt-auto rounded-2xl border border-dashed border-border bg-muted/40 p-4">
          <p className="text-muted-foreground mb-2 text-xs font-medium">
            Learn on the go
          </p>
          <div className="text-muted-foreground flex items-center gap-3">
            <Smartphone className="size-10 shrink-0 opacity-80" aria-hidden />
            <p className="text-xs leading-snug">
              Mobile app coming soon — same progress, offline-friendly lessons.
            </p>
          </div>
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <header className="border-border bg-background/95 supports-backdrop-filter:bg-background/80 z-40 flex h-14 shrink-0 items-center gap-3 border-b px-4 backdrop-blur lg:px-8">
          <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle className="sr-only">Main menu</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-6">
                <Link
                  href="/dashboard"
                  className="text-foreground flex items-center gap-2 font-semibold"
                  onClick={() => setMobileNavOpen(false)}
                >
                  <GraduationCap className="text-primary size-8" aria-hidden />
                  Skill-Stad
                </Link>
                <NavList onNavigate={() => setMobileNavOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>

          <div className="relative max-w-full flex-1">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
              aria-hidden
            />
            <Input
              type="search"
              name="q"
              placeholder="Search courses, lessons, resources…"
              className="bg-muted/60 border-transparent pl-10"
              aria-label="Search courses, lessons, and resources"
            />
          </div>

          <div className="ml-auto flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground"
              aria-label="Notifications"
            >
              <Bell className="size-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    className="gap-2 px-2"
                    aria-label="Account menu"
                  />
                }
              >
                <Avatar className="size-9">
                  <AvatarFallback className="bg-primary/15 text-primary text-sm font-semibold">
                    JL
                  </AvatarFallback>
                </Avatar>
                <span className="text-foreground hidden text-sm font-medium md:inline">
                  Jamie Lee
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">
                        Jamie Lee Smith
                      </span>
                      <span className="text-muted-foreground text-xs">
                        jamie@example.edu
                      </span>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem render={<Link href="/settings" />}>
                    <UserRound className="size-4" />
                    Profile & account
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link href="/login" />}>
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main
          id="main-content"
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-6 lg:px-8 lg:py-8"
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
