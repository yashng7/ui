import { DocsLayout } from "@/components/docs-layout"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { CopyButton } from "@/components/copy-button"
import { getComponentFromRegistry, getAllComponents } from "@/lib/component-registry"
import { notFound } from "next/navigation"

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  try {
    const components = await getAllComponents()
    return components.map((component) => ({
      slug: component.name.toLowerCase(),
    }))
  } catch (error) {
    console.error("Failed to generate static params:", error)
    // Fallback for when the registry can't be read at build time
    return [
      { slug: "button" },
      { slug: "card" },
      { slug: "input" },
      { slug: "badge" },
      { slug: "sheet" },
    ]
  }
}

export async function generateMetadata({ params }: PageProps) {
  const component = await getComponentFromRegistry(params.slug)
  
  if (!component) {
    return {
      title: "Component Not Found",
    }
  }
  
  return {
    title: `${component.name} - UX4G`,
    description: component.description,
  }
}

function DynamicPreviewRenderer({ previewConfig }: { previewConfig: any }) {
  // This function contains all the preview logic.
  // It consolidates the rendering logic based on the registry config.
  switch (previewConfig.componentType) {
    case "buttons":
      return (
        <div className={`flex ${previewConfig.layout === "horizontal" ? "gap-2" : "flex-col space-y-2"}`}>
          {previewConfig.variants?.map((variant: string) => (
            <Button key={variant} variant={variant as any}>
              {variant.charAt(0).toUpperCase() + variant.slice(1)}
            </Button>
          ))}
        </div>
      )
    case "card":
      return (
        <Card className={previewConfig.width || "w-80"}>
          {previewConfig.showHeader && (
            <CardHeader>
              <CardTitle>{previewConfig.header?.title || "Card Title"}</CardTitle>
              <CardDescription>{previewConfig.header?.description || "Card description goes here."}</CardDescription>
            </CardHeader>
          )}
          {previewConfig.showContent && (
            <CardContent>
              <p>{previewConfig.content || "Card content goes here."}</p>
            </CardContent>
          )}
          {previewConfig.showFooter && (
            <CardFooter>
              <p>{previewConfig.footer || "Card footer content."}</p>
            </CardFooter>
          )}
        </Card>
      )
    case "inputs":
      return (
        <div className={`space-y-2 ${previewConfig.width || "w-80"}`}>
          {Array.from({ length: previewConfig.count || 2 }, (_, i) => (
            <Input key={i} placeholder={previewConfig.placeholders?.[i] || `Input ${i + 1}`} />
          ))}
        </div>
      )
    case "badges":
      return (
        <div className="flex gap-2">
          {previewConfig.variants?.map((variant: string) => (
            <Badge key={variant} variant={variant as any}>
              {variant.charAt(0).toUpperCase() + variant.slice(1)}
            </Badge>
          ))}
        </div>
      )
    case "sheet":
      return (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">{previewConfig.triggerText || "Open Sheet"}</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{previewConfig.title || "Sheet Title"}</SheetTitle>
            </SheetHeader>
            <p>{previewConfig.content || "Sheet content goes here."}</p>
          </SheetContent>
        </Sheet>
      )
    default:
      return <p className="text-red-500">Unknown preview component type: {previewConfig.componentType}</p>
  }
}

function RegistryDrivenPage({ pageStructure, component }: { pageStructure: any[], component: any }) {
  return (
    <div className="space-y-8">
      {pageStructure.map((section, index) => {
        switch (section.type) {
          case "hero":
            return (
              <div key={index} className="space-y-4">
                <h1 className="text-display-3 font-semibold">{section.title}</h1>
                <p className="text-body-1 text-neutral-600">
                  {section.description}
                </p>
              </div>
            )
          case "preview":
            return (
              <div key={index} className="space-y-4">
                <h2 className="text-headline-4 font-semibold">Preview</h2>
                <div className="rounded-lg border p-6 bg-white">
                  <DynamicPreviewRenderer previewConfig={section} />
                </div>
              </div>
            )
          case "installation":
            return (
              <div key={index} className="space-y-4">
                <h2 className="text-headline-4 font-semibold">Installation</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-headline-6 font-semibold mb-2">Install Dependencies</h3>
                    <div className="relative">
                      <pre className="rounded-lg bg-neutral-50 p-4 text-sm">
                        <code>pnpm add {component.dependencies.join(" ")}</code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-headline-6 font-semibold mb-2">Create the Component</h3>
                    <p className="text-body-3 text-neutral-600 mb-2">
                      Create <code>{section.componentPath}</code> with the following code:
                    </p>
                    <div className="relative">
                      <pre className="rounded-lg bg-neutral-50 p-4 text-sm overflow-x-auto">
                        <code>{component.componentCode}</code>
                      </pre>
                      <CopyButton text={component.componentCode} className="absolute right-2 top-2" />
                    </div>
                  </div>
                </div>
              </div>
            )
          case "usage":
            return (
              <div key={index} className="space-y-4">
                <h2 className="text-headline-4 font-semibold">Usage</h2>
                <div className="relative">
                  <pre className="rounded-lg bg-neutral-50 p-4 text-sm">
                    <code>{section.code}</code>
                  </pre>
                  <CopyButton text={section.code} className="absolute right-2 top-2" />
                </div>
              </div>
            )
          default:
            return null
        }
      })}
    </div>
  )
}

export default async function ComponentPage({ params }: PageProps) {
  const component = await getComponentFromRegistry(params.slug)
  
  // If the component is not found or if it's missing the pageStructure,
  // we treat it as not found. This enforces that all content comes from the registry.
  if (!component || !component.pageStructure) {
    notFound()
  }

  return (
    <DocsLayout>
      <RegistryDrivenPage 
        pageStructure={component.pageStructure} 
        component={component} 
      />
    </DocsLayout>
  )
}