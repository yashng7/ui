"use client";

import { useMemo } from "react";
import Fuse from "fuse.js";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface Component {
  name: string;
  description: string;
  href: string;
  tags: string[];
}

// Component registry - we'll expand this as we add more components
const components: Component[] = [
  {
    name: "Button",
    description: "A versatile button component with multiple variants and sizes.",
    href: "/docs/components/button",
    tags: ["button", "action", "form"],
  },
  {
    name: "Card",
    description: "A container component for grouping content with optional headers and footers.",
    href: "/docs/components/card",
    tags: ["card", "container", "layout"],
  },
  {
    name: "Input",
    description: "A text input component with various states and validation support.",
    href: "/docs/components/input",
    tags: ["input", "form", "text"],
  },
  {
    name: "Badge",
    description: "A small status indicator component for labels and tags.",
    href: "/docs/components/badge",
    tags: ["badge", "status", "label"],
  },
  {
    name: "Sheet",
    description: "A side panel that slides in from the edge of the screen.",
    href: "/docs/components/sheet",
    tags: ["sheet", "panel", "overlay"],
  },
];

interface ComponentGridProps {
  searchQuery?: string;
}

export function ComponentGrid({ searchQuery }: ComponentGridProps) {
  const filteredComponents = useMemo(() => {
    if (!searchQuery) return components;

    const fuse = new Fuse(components, {
      keys: ["name", "description", "tags"],
      threshold: 0.3,
    });

    return fuse.search(searchQuery).map((result) => result.item);
  }, [searchQuery]);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {filteredComponents.map((component) => (
        <Card
          key={component.name}
          className="group cursor-pointer transition-shadow hover:shadow-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{component.name}</CardTitle>
              <Badge variant="secondary">{component.tags[0]}</Badge>
            </div>
            <CardDescription>{component.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <Link
              href={component.href}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              View Component →
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}