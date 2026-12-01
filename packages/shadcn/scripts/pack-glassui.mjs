// Builds the standalone `glassui` CLI and stages it as its own npm package.
//
//   node scripts/pack-glassui.mjs 0.1.0            build + stage + npm pack
//   node scripts/pack-glassui.mjs 0.1.0 --publish  ...then npm publish
//
// The workspace package keeps the name `shadcn`, because the docs app and the
// other packages depend on it by that name. Only the staged copy in .glassui/
// is renamed. @shadcn/registry is bundled in, since the copy on npm has no
// glass style and its REGISTRY_URL points at ui.shadcn.com.
import { execFileSync } from "node:child_process"
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const [version, ...flags] = process.argv.slice(2)

if (!version || !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version)) {
  console.error("usage: node scripts/pack-glassui.mjs <version> [--publish]")
  process.exit(1)
}

const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { stdio: "inherit", cwd: root, ...opts })

// The bundled registry code comes from its dist, so rebuild it first.
run("pnpm", ["--filter=@shadcn/registry", "build"])
run("pnpm", ["exec", "tsup"], {
  env: { ...process.env, GLASSUI_VERSION: version },
})

const source = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
const registry = JSON.parse(
  readFileSync(join(root, "../registry/package.json"), "utf8")
)

const dependencies = { ...source.dependencies }
delete dependencies["@shadcn/registry"]
// Runtime deps of the bundled registry code that the CLI did not have.
for (const [name, range] of Object.entries(registry.dependencies ?? {})) {
  if (!(name in dependencies) && !range.startsWith("workspace:")) {
    dependencies[name] = range
  }
}
for (const [name, range] of Object.entries(dependencies)) {
  if (range.startsWith("workspace:")) {
    throw new Error(`${name} is still a workspace dependency`)
  }
}

const out = join(root, ".glassui")
rmSync(out, { recursive: true, force: true })
mkdirSync(out)
cpSync(join(root, "dist-glassui"), join(out, "dist"), { recursive: true })
cpSync(join(root, "../../LICENSE.md"), join(out, "LICENSE.md"))
cpSync(join(root, "README.glassui.md"), join(out, "README.md"))

writeFileSync(
  join(out, "package.json"),
  JSON.stringify(
    {
      name: "glassui",
      version,
      description: "Add liquid glass components to your app.",
      homepage: "https://glass-ui-kit.vercel.app",
      license: "MIT",
      repository: {
        type: "git",
        url: "https://github.com/Silas0023/glass-ui.git",
        directory: "packages/shadcn",
      },
      keywords: ["components", "ui", "tailwind", "liquid-glass", "shadcn"],
      type: "module",
      bin: { glassui: "./dist/index.js" },
      files: ["dist"],
      engines: source.engines,
      dependencies,
      publishConfig: { access: "public" },
    },
    null,
    2
  ) + "\n"
)

run("npm", ["pack", "--dry-run"], { cwd: out })

if (flags.includes("--publish")) {
  run("npm", ["publish"], { cwd: out })
}
