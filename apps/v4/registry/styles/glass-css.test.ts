import { readFileSync } from "node:fs"
import path from "node:path"
import postcss from "postcss"
import { describe, expect, it } from "vitest"

import { buildRegistryBase, DEFAULT_CONFIG } from "../config"
import { GLASS_CSS, GLASS_UTILITIES } from "./glass-css"

// Prettier wraps long values in the CSS file, so compare with whitespace
// collapsed.
function normalize(value: string) {
  return value
    .replace(/\s+/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .trim()
}

function normalizeUtilities(
  utilities: Record<string, Record<string, string | object>>
) {
  return Object.fromEntries(
    Object.entries(utilities).map(([name, body]) => [
      name,
      Object.fromEntries(
        Object.entries(body).map(([key, value]) => [
          normalize(key),
          typeof value === "string" ? normalize(value) : value,
        ])
      ),
    ])
  )
}

function readDocsUtilities() {
  const source = readFileSync(
    path.join(__dirname, "../../app/glass.css"),
    "utf8"
  )
  const utilities: Record<string, Record<string, string | object>> = {}

  postcss.parse(source).walkAtRules("utility", (utility) => {
    const body: Record<string, string | object> = {}
    utility.each((node) => {
      if (node.type === "decl") {
        body[node.prop] = node.value
      } else if (node.type === "atrule" && node.name === "apply") {
        body[`@apply ${node.params}`] = {}
      } else if (node.type !== "comment") {
        throw new Error(
          `app/glass.css: ${utility.params} may only hold declarations and @apply`
        )
      }
    })
    utilities[`@utility ${utility.params}`] = body
  })

  return utilities
}

describe("glass css", () => {
  it("ships the same utilities the docs load", () => {
    expect(normalizeUtilities(GLASS_UTILITIES)).toEqual(
      normalizeUtilities(readDocsUtilities())
    )
  })

  it("is written only for the glass style", () => {
    const glass = buildRegistryBase({ ...DEFAULT_CONFIG, style: "glass" })
    const luma = buildRegistryBase({ ...DEFAULT_CONFIG, style: "luma" })

    expect(glass.css).toMatchObject(GLASS_CSS)
    expect(Object.keys(luma.css)).not.toContain("@utility glass-surface")
    expect(Object.keys(luma.css)).not.toContain(".cn-toast")
  })
})
