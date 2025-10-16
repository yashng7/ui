export interface RegistryItem {
  name: string
  type: string
  dependencies: string[]
  registryDependencies: string[]
  files: Array<{
    path: string
    type: string
    content: string
  }>
}

export interface RegistryComponent {
  name: string
  description: string
  dependencies: string[]
  tags: string[]
  componentCode: string
  usageCode: string
}

// Simple component data - in a real app this would be loaded from JSON files
export const componentRegistryData: Record<string, RegistryComponent> = {
  button: {
    name: "Button",
    description: "A versatile button component with multiple variants and sizes.",
    dependencies: ["@radix-ui/react-slot", "class-variance-authority", "clsx", "tailwind-merge"],
    tags: ["button", "action", "form"],
    componentCode: `// Button component code here`,
    usageCode: `// Button usage example here`,
  },
  card: {
    name: "Card",
    description: "A container component for grouping content with optional headers and footers.",
    dependencies: [],
    tags: ["card", "container", "layout"],
    componentCode: `// Card component code here`,
    usageCode: `// Card usage example here`,
  },
}

// Helper function to get component from registry
export function getComponentFromRegistry(slug: string): RegistryComponent | null {
  return componentRegistryData[slug] || null
}

// Get all available components
export function getAllComponents(): RegistryComponent[] {
  return Object.values(componentRegistryData)
}

export type Registry = RegistryItem[]