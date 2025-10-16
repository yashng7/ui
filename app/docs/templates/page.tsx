import { DocsLayout } from "@/components/docs-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const templates = [
  {
    name: "Login Form",
    description: "A complete login form with validation and accessibility features",
    href: "/docs/templates/login-form",
    tags: ["form", "authentication", "validation"],
    preview: "👤 Login form with email/password fields and social login options",
  },
  {
    name: "Dashboard Layout",
    description: "A responsive dashboard layout with sidebar navigation and header",
    href: "/docs/templates/dashboard-layout",
    tags: ["layout", "navigation", "responsive"],
    preview: "📊 Dashboard with sidebar, header, and main content area",
  },
  {
    name: "Data Table",
    description: "A sortable, filterable data table with pagination",
    href: "/docs/templates/data-table",
    tags: ["table", "data", "sorting"],
    preview: "📋 Sortable table with search, filters, and pagination",
  },
  {
    name: "Profile Settings",
    description: "User profile settings form with avatar upload and preferences",
    href: "/docs/templates/profile-settings",
    tags: ["form", "profile", "settings"],
    preview: "⚙️ Profile form with avatar, personal info, and settings",
  },
  {
    name: "Product Card Grid",
    description: "A responsive grid of product cards with images and actions",
    href: "/docs/templates/product-grid",
    tags: ["grid", "cards", "ecommerce"],
    preview: "🛍️ Product grid with images, prices, and add to cart buttons",
  },
  {
    name: "Notification Center",
    description: "A notification dropdown with different types of alerts",
    href: "/docs/templates/notifications",
    tags: ["notifications", "dropdown", "alerts"],
    preview: "🔔 Notification center with different alert types and actions",
  },
]

export default function TemplatesPage() {
  return (
    <DocsLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-display-2 font-semibold tracking-tight">
            Templates
          </h1>
          <p className="text-body-1 text-neutral-600">
            Ready-to-use templates built with UX4G components. Copy, customize, and deploy.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <Card
              key={template.name}
              className="group cursor-pointer transition-shadow hover:shadow-lg"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{template.name}</CardTitle>
                  <Badge variant="secondary">{template.tags[0]}</Badge>
                </div>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-neutral-500 mb-3">
                  {template.preview}
                </div>
                <Link
                  href={template.href}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View Template →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-lg border bg-blue-50 p-6">
          <h3 className="text-headline-5 font-semibold text-blue-900 mb-2">
            Want to contribute a template?
          </h3>
          <p className="text-body-2 text-blue-700 mb-4">
            Have a great template idea? We'd love to feature templates from the community.
          </p>
          <Button variant="outline" size="sm">
            <Link href="https://github.com/ux4g-ui/ui">
              Submit Template Idea
            </Link>
          </Button>
        </div>
      </div>
    </DocsLayout>
  )
}
