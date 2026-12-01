"use client"

import * as React from "react"

// Second layer of the glass style: the rim bends what is behind it.
//
// backdrop-filter: url(#…) only renders in Chromium. Safari and Firefox drop
// the whole declaration, blur included, so the filter is switched on through
// a data attribute that is only set where navigator.userAgentData exists
// (Chromium only). app/glass.css reads the attribute and routes the filters
// into --glass-filter and --glass-lens-filter.
//
// The map is neutral grey in the middle and ramps at the edges, so only the
// rim refracts: each edge samples from further inside, like the edge of a
// thick lens.
const EDGE_MAP = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="none"><defs><linearGradient id="x"><stop offset="0" stop-color="#ff0000"/><stop offset=".14" stop-color="#800000"/><stop offset=".86" stop-color="#800000"/><stop offset="1" stop-color="#000000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#00ff00"/><stop offset=".14" stop-color="#008000"/><stop offset=".86" stop-color="#008000"/><stop offset="1" stop-color="#000000"/></linearGradient></defs><rect width="100" height="100" fill="url(#x)"/><rect width="100" height="100" fill="url(#y)" style="mix-blend-mode:screen"/></svg>`
)}`

function EdgeFilter({ id, scale }: { id: string; scale: number }) {
  return (
    <filter
      id={id}
      x="0"
      y="0"
      width="1"
      height="1"
      filterUnits="objectBoundingBox"
      primitiveUnits="objectBoundingBox"
      colorInterpolationFilters="sRGB"
    >
      <feImage
        href={EDGE_MAP}
        x="0"
        y="0"
        width="1"
        height="1"
        preserveAspectRatio="none"
        result="map"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="map"
        scale={scale}
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  )
}

export function GlassRefraction() {
  React.useEffect(() => {
    if (!("userAgentData" in navigator)) {
      return
    }

    const root = document.documentElement
    root.setAttribute("data-glass-refraction", "")
    return () => root.removeAttribute("data-glass-refraction")
  }, [])

  return (
    <svg
      aria-hidden
      width="0"
      height="0"
      className="pointer-events-none absolute size-0 overflow-hidden"
    >
      <EdgeFilter id="glass-refraction" scale={0.16} />
      <EdgeFilter id="glass-lens-refraction" scale={0.25} />
    </svg>
  )
}
