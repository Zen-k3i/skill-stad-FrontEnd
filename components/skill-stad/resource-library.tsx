"use client";

import { useMemo, useState } from "react";
import { FileCode, FileText, Video } from "lucide-react";

import { resources, type ResourceItem } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const CATEGORIES: Array<ResourceItem["category"] | "All"> = [
  "All",
  "Backend",
  "DevOps",
  "Database",
  "Frontend",
  "Security",
  "Data",
];

function TypeIcon({ type }: { type: ResourceItem["type"] }) {
  switch (type) {
    case "Video":
      return <Video className="size-4" aria-hidden />;
    case "Repo":
      return <FileCode className="size-4" aria-hidden />;
    default:
      return <FileText className="size-4" aria-hidden />;
  }
}

export function ResourceLibrary() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      const catOk = category === "All" || r.category === category;
      const text = `${r.title} ${r.techTag} ${r.type}`.toLowerCase();
      const qOk = !q || text.includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <div>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          {/* Left column */}
          <div className="flex flex-col gap-2 w-full sm:flex-1">
            <Label htmlFor="resource-search">Search</Label>
            <Input
              id="resource-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by title, tag, or type…"
            />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-2 w-full sm:w-48">
            <Label htmlFor="resource-category">Category</Label>
            <Select
              value={category}
              onValueChange={(v) =>
                setCategory(v as (typeof CATEGORIES)[number])
              }
            >
              <SelectTrigger id="resource-category" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <p className="text-muted-foreground mb-4 text-sm" aria-live="polite">
          Showing {filtered.length} resource{filtered.length === 1 ? "" : "s"}
        </p>

        <ul className="grid gap-4 sm:grid-cols-2">
          {filtered.map((r) => (
            <li key={r.id}>
              <Card className="h-full">
                <CardHeader className="pb-2">
                  <div className="mb-2 flex items-center gap-2">
                    <TypeIcon type={r.type} />
                    <Badge variant="secondary">{r.type}</Badge>
                  </div>
                  <CardTitle className="text-base leading-snug">
                    {r.title}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {r.category}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge className="font-mono text-xs">{r.techTag}</Badge>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        {filtered.length === 0 ? (
          <p className="text-muted-foreground mt-8 text-center text-sm">
            No resources match — try another category or search.
          </p>
        ) : null}
      </div>

      <aside aria-labelledby="contrib-heading">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle id="contrib-heading" className="text-lg">
              Suggest a resource
            </CardTitle>
            <CardDescription>
              Quick-add form — admins review before publication.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="form">
              <TabsList className="mb-4 w-full">
                <TabsTrigger value="form" className="flex-1">
                  Submit
                </TabsTrigger>
                <TabsTrigger value="rules" className="flex-1">
                  Rules
                </TabsTrigger>
              </TabsList>
              <TabsContent value="form">
                <form className="space-y-4" action="#" method="post">
                  <div className="space-y-2">
                    <Label htmlFor="res-title">Title</Label>
                    <Input
                      id="res-title"
                      name="title"
                      required
                      placeholder="e.g. GraphQL schema design"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="res-url">URL</Label>
                    <Input
                      id="res-url"
                      name="url"
                      type="url"
                      required
                      placeholder="https://"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="res-tag">Tech tag</Label>
                    <Input
                      id="res-tag"
                      name="tag"
                      required
                      placeholder="e.g. Spring Boot"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="res-note">
                      Note to reviewer (optional)
                    </Label>
                    <Textarea
                      id="res-note"
                      name="note"
                      rows={3}
                      placeholder="Why this helps learners…"
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Submit for review
                  </Button>
                </form>
              </TabsContent>
              <TabsContent value="rules">
                <ul className="text-muted-foreground space-y-2 text-sm leading-relaxed">
                  <li>• Links must be relevant to listed skills.</li>
                  <li>• No paywalled-only content without a free tier.</li>
                  <li>• You will get credit as a contributor when approved.</li>
                </ul>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
