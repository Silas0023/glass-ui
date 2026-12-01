import { copyFileSync } from "fs"
import { defineConfig } from "tsup"

// GLASSUI_VERSION builds the standalone glassui CLI: @shadcn/registry is
// bundled in (the copy on npm has no glass style and points at ui.shadcn.com)
// and the output goes to dist-glassui. See scripts/pack-glassui.mjs.
const glassuiVersion = process.env.GLASSUI_VERSION

export default defineConfig((options) => ({
  // Wipe dist for production builds, but preserve it during `--watch` so the
  // `dist/tailwind.css` artifact the app imports never vanishes at cold start.
  clean: !options.watch,
  dts: !glassuiVersion,
  entry: [
    "src/index.ts",
    "src/registry/index.ts",
    "src/schema/index.ts",
    "src/mcp/index.ts",
    "src/utils/index.ts",
    "src/icons/index.ts",
    "src/preset/index.ts",
    "src/tailwind.css",
  ],
  format: ["esm"],
  sourcemap: false,
  minify: true,
  target: "esnext",
  outDir: glassuiVersion ? "dist-glassui" : "dist",
  env: glassuiVersion
    ? { CLI_NAME: "glassui", CLI_VERSION: glassuiVersion }
    : undefined,
  treeshake: true,
  // Bundle @antfu/ni and its dependency tinyexec to avoid
  // module resolution failures with npx temporary installs.
  noExternal: [
    "@antfu/ni",
    "tinyexec",
    ...(glassuiVersion ? [/^@shadcn\/registry/] : []),
  ],
  onSuccess: async () => {
    const outDir = glassuiVersion ? "dist-glassui" : "dist"
    copyFileSync("src/tailwind.css", `${outDir}/tailwind.css`)
  },
}))
