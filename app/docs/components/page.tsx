"use client"

import { useState } from "react"
import { DocsLayout } from "@/components/docs-layout"
import { ComponentGrid } from "@/components/component-grid"
import { SearchInput } from "@/components/search-input"

export default function ComponentsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <DocsLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-display-2 font-semibold tracking-tight">
            Components
          </h1>
          <p className="text-body-1 text-neutral-600">
            Beautifully designed components built with accessibility in mind.
          </p>
        </div>

        <SearchInput
          placeholder="Search components..."
          value={searchQuery}
          onChange={setSearchQuery}
        />

        <ComponentGrid searchQuery={searchQuery} />
      </div>
    </DocsLayout>
  )
}
