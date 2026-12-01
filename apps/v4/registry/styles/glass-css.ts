// CSS the glass style writes into a project's stylesheet on init.
//
// The five materials are the same utilities as app/glass.css, which the docs
// load directly. glass-css.test.ts fails when the two drift apart. Each
// utility is declarations plus one @apply because that is all the CLI's CSS
// writer keeps intact: nested @variant or @media blocks inside @utility come
// out as broken rules.
//
// Sonner keeps `cn-toast` as a literal class in every style (the transform
// only inlines className), so the toast material ships as a real rule here.
export const GLASS_UTILITIES = {
  "@utility glass-surface": {
    "--glass-a": "var(--glass-opacity, 60%)",
    "--glass-hi": "0.75",
    "--glass-lo": "0.3",
    "--glass-glow": "0.18",
    "--glass-rim":
      "1px 1px 0 0 rgb(255 255 255 / calc(var(--glass-hi) * var(--glass-shine, 1))), inset -1px -1px 0 0 rgb(255 255 255 / calc(var(--glass-lo) * var(--glass-shine, 1))), inset 0 0 16px 0 rgb(255 255 255 / calc(var(--glass-glow) * var(--glass-shine, 1)))",
    "-webkit-backdrop-filter":
      "var(--glass-filter, blur(var(--glass-blur, 24px)) saturate(var(--glass-saturate, 180%)))",
    "backdrop-filter":
      "var(--glass-filter, blur(var(--glass-blur, 24px)) saturate(var(--glass-saturate, 180%)))",
    "@apply inset-shadow-(--glass-rim) *:[--glass-inner-filter:none] dark:[--glass-glow:0.04] dark:[--glass-hi:0.2] dark:[--glass-lo:0.06] [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none [@media(prefers-reduced-transparency:reduce)]:[--glass-a:100%]! [@supports_not_((backdrop-filter:blur(1px))_or_(-webkit-backdrop-filter:blur(1px)))]:[--glass-a:96%]!":
      {},
  },
  "@utility glass-panel": {
    "--glass-a": "var(--glass-panel-opacity, var(--glass-opacity, 55%))",
    "--glass-hi": "0.7",
    "--glass-lo": "0.25",
    "--glass-glow": "0.14",
    "--glass-rim":
      "1px 1px 0 0 rgb(255 255 255 / calc(var(--glass-hi) * var(--glass-shine, 1))), inset -1px -1px 0 0 rgb(255 255 255 / calc(var(--glass-lo) * var(--glass-shine, 1))), inset 0 0 24px 0 rgb(255 255 255 / calc(var(--glass-glow) * var(--glass-shine, 1)))",
    "-webkit-backdrop-filter":
      "var(--glass-panel-filter, var(--glass-inner-filter, blur(var(--glass-panel-blur, var(--glass-blur, 24px))) saturate(var(--glass-saturate, 180%))))",
    "backdrop-filter":
      "var(--glass-panel-filter, var(--glass-inner-filter, blur(var(--glass-panel-blur, var(--glass-blur, 24px))) saturate(var(--glass-saturate, 180%))))",
    "@apply inset-shadow-(--glass-rim) *:[--glass-inner-filter:none] dark:[--glass-glow:0.03] dark:[--glass-hi:0.16] dark:[--glass-lo:0.05] [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none [@media(prefers-reduced-transparency:reduce)]:[--glass-a:100%]! [@supports_not_((backdrop-filter:blur(1px))_or_(-webkit-backdrop-filter:blur(1px)))]:[--glass-a:96%]!":
      {},
  },
  "@utility glass-control": {
    "--glass-a": "var(--glass-control-opacity, 40%)",
    "--glass-a-2": "var(--glass-control-opacity-hover, 58%)",
    "--glass-hi": "0.55",
    "--glass-lo": "0.2",
    "--glass-glow": "0.12",
    "--glass-sheen": "0.14",
    "--glass-rim":
      "1px 1px 0 0 rgb(255 255 255 / calc(var(--glass-hi) * var(--glass-shine, 1))), inset -1px -1px 0 0 rgb(255 255 255 / calc(var(--glass-lo) * var(--glass-shine, 1))), inset 0 0 8px 0 rgb(255 255 255 / calc(var(--glass-glow) * var(--glass-shine, 1)))",
    "background-image":
      "linear-gradient(to bottom, rgb(255 255 255 / calc(var(--glass-sheen) * var(--glass-shine, 1))), rgb(255 255 255 / 0) 60%)",
    "-webkit-backdrop-filter":
      "var(--glass-inner-filter, blur(var(--glass-control-blur, 12px)) saturate(var(--glass-saturate, 180%)))",
    "backdrop-filter":
      "var(--glass-inner-filter, blur(var(--glass-control-blur, 12px)) saturate(var(--glass-saturate, 180%)))",
    "@apply inset-shadow-(--glass-rim) dark:[--glass-glow:0.05] dark:[--glass-hi:0.22] dark:[--glass-lo:0.06] dark:[--glass-sheen:0.07] [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none [@media(prefers-reduced-transparency:reduce)]:[--glass-a-2:100%]! [@media(prefers-reduced-transparency:reduce)]:[--glass-a:92%]! [@supports_not_((backdrop-filter:blur(1px))_or_(-webkit-backdrop-filter:blur(1px)))]:[--glass-a-2:100%]! [@supports_not_((backdrop-filter:blur(1px))_or_(-webkit-backdrop-filter:blur(1px)))]:[--glass-a:92%]!":
      {},
  },
  "@utility glass-well": {
    "--glass-shade": "0.1",
    "--glass-lo": "0.6",
    "--glass-rim":
      "0 1px 2px 0 rgb(0 0 0 / calc(var(--glass-shade) * var(--glass-shine, 1))), inset 0 -1px 0 0 rgb(255 255 255 / calc(var(--glass-lo) * var(--glass-shine, 1)))",
    "-webkit-backdrop-filter":
      "var(--glass-inner-filter, blur(var(--glass-control-blur, 12px)) saturate(var(--glass-saturate, 180%)))",
    "backdrop-filter":
      "var(--glass-inner-filter, blur(var(--glass-control-blur, 12px)) saturate(var(--glass-saturate, 180%)))",
    "@apply inset-shadow-(--glass-rim) *:[--glass-inner-filter:none] dark:[--glass-lo:0.08] dark:[--glass-shade:0.4] [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none":
      {},
  },
  "@utility glass-lens": {
    "--glass-hi": "0.9",
    "--glass-shade": "0.08",
    "--glass-rim":
      "0 1px 0 0 rgb(255 255 255 / calc(var(--glass-hi) * var(--glass-shine, 1))), inset 0 -1px 1px 0 rgb(0 0 0 / calc(var(--glass-shade) * var(--glass-shine, 1)))",
    "-webkit-backdrop-filter": "var(--glass-lens-filter, none)",
    "backdrop-filter": "var(--glass-lens-filter, none)",
    "@apply inset-shadow-(--glass-rim) dark:[--glass-hi:0.3] dark:[--glass-shade:0.2]":
      {},
  },
}

export const GLASS_CSS = {
  ...GLASS_UTILITIES,
  ".cn-toast": {
    "@apply glass-surface bg-popover/(--glass-a)! border-foreground/10! text-popover-foreground! rounded-2xl! shadow-lg!":
      {},
  },
}
