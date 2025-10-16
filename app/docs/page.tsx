import { DocsLayout } from "@/components/docs-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DocsPage() {
  return (
    <DocsLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-display-2 font-semibold tracking-tight">
            Get Started
          </h1>
          <p className="text-body-1 text-neutral-600">
            Welcome to UX4G, a design system for Indian Government digital services.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Installation</CardTitle>
              <CardDescription>
                How to install and set up UX4G in your project.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/docs/installation">View Installation Guide</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Components</CardTitle>
              <CardDescription>
                Browse our collection of accessible, reusable components.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/docs/components">Browse Components</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-headline-3 font-semibold">About UX4G</h2>
          <p className="text-body-1 text-neutral-600">
            UX4G is a comprehensive design system built specifically for Indian Government digital services. 
            It provides a consistent, accessible, and beautiful user experience across all government platforms.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <h3 className="text-headline-6 font-semibold">Accessible</h3>
              <p className="text-body-3 text-neutral-600">
                All components meet WCAG 2.1 Level AA standards for accessibility.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-headline-6 font-semibold">Multilingual</h3>
              <p className="text-body-3 text-neutral-600">
                Supports Indic scripts and multiple languages for comprehensive coverage.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-headline-6 font-semibold">Copy & Paste</h3>
              <p className="text-body-3 text-neutral-600">
                Not a package - copy the code you need and customize it for your project.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DocsLayout>
  )
}
