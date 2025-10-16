// import type { RegistryComponent } from "./registry"
import fs from "fs"
import path from "path"

export interface RegistryComponent {
    name: string
    description: string
    dependencies: string[]
    tags: string[]
    componentFile: string
    componentCode: string
    usageExample: string
    pageStructure?: any[] // Add this line
  }

// Registry data loaded from metadata and component files
let componentRegistryCache: Record<string, RegistryComponent> | null = null


async function loadComponentRegistry(): Promise<Record<string, RegistryComponent>> {
  if (componentRegistryCache) {
    return componentRegistryCache
  }

  const registryDir = path.join(process.cwd(), "registry")
  console.log("Registry directory:", registryDir)
  
  try {
    const metadataFiles = fs.readdirSync(registryDir).filter(file => file.endsWith(".json"))
    console.log("Found metadata files:", metadataFiles)
    
    const registry: Record<string, RegistryComponent> = {}
    
    for (const file of metadataFiles) {
      try {
        const metadataPath = path.join(registryDir, file)
        console.log("Reading metadata file:", metadataPath)
        
        const metadataContent = fs.readFileSync(metadataPath, "utf-8")
        const metadata = JSON.parse(metadataContent)
        console.log("Parsed metadata:", metadata)
        
        if (!metadata.componentFile) {
          console.error(`No componentFile specified in ${file}`)
          continue
        }
        
        // Read the actual component file
        const componentPath = path.join(registryDir, metadata.componentFile)
        console.log("Reading component file:", componentPath)
        
        if (!fs.existsSync(componentPath)) {
          console.error(`Component file not found: ${componentPath}`)
          continue
        }
        
        const componentCode = fs.readFileSync(componentPath, "utf-8")
        
        registry[metadata.name.toLowerCase()] = {
          name: metadata.name.charAt(0).toUpperCase() + metadata.name.slice(1),
          description: metadata.description,
          dependencies: metadata.dependencies || [],
          tags: metadata.tags || [],
          componentCode: componentCode,
          componentFile: metadata.componentFile,
          usageExample: metadata.usageExample || `// Usage example for ${metadata.name}`,
          pageStructure: metadata.pageStructure,
        }
      } catch (error) {
        console.error(`Failed to load registry file ${file}:`, error)
      }
    }
    
    console.log("Final registry:", Object.keys(registry))
    componentRegistryCache = registry
    return registry
  } catch (error) {
    console.error("Failed to load registry directory:", error)
    return {}
  }
}

// Helper function to get component from registry
export async function getComponentFromRegistry(slug: string): Promise<RegistryComponent | null> {
  const registry = await loadComponentRegistry()
  return registry[slug] || null
}

// Get all available components
export async function getAllComponents(): Promise<RegistryComponent[]> {
  const registry = await loadComponentRegistry()
  return Object.values(registry)
}

// Export for static generation (fallback to empty object for build time)
export const componentRegistry: Record<string, RegistryComponent> = {}
