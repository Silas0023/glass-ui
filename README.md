# glass-ui

Liquid glass components you copy into your app. Accessible, composable, and yours to customize.

glass-ui is a fork of [shadcn/ui](https://github.com/shadcn-ui/ui). It adds a **glass** style, made the default, where every component is built from five glass materials: surface, panel, control, well and lens. The other shadcn/ui styles are still available.

## Get started

```bash
npx glassui@latest init
npx glassui@latest add button card dialog
```

Docs and live previews: https://glass-ui-kit.vercel.app

## Tuning the glass

Set these on `:root` or on any ancestor:

| Variable           | What it controls                    | Default |
| ------------------ | ----------------------------------- | ------- |
| `--glass-blur`     | blur behind surfaces and panels     | `24px`  |
| `--glass-saturate` | saturation of what shows through    | `180%`  |
| `--glass-opacity`  | fill opacity of surfaces and panels | `60%`   |
| `--glass-shine`    | strength of the lit rim, `0` to `2` | `1`     |

Glass needs something behind it to show. Put the components over an image, a gradient or other content.

## Repository layout

- `apps/v4`: the docs site and the registry (`registry/styles/style-glass.css` is the glass style).
- `packages/shadcn`: the CLI. `node packages/shadcn/scripts/pack-glassui.mjs <version>` builds and stages the `glassui` npm package.

## Credits

Built on [shadcn/ui](https://ui.shadcn.com) by shadcn, licensed under MIT.

## License

Licensed under the [MIT license](./LICENSE.md).
