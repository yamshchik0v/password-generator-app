import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'

function measure(panel: HTMLElement) {
  return { left: panel.offsetLeft, top: panel.offsetTop, width: panel.offsetWidth, height: panel.offsetHeight }
}

export function usePanelResizeAnimation(ref: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const container = ref.current
    if (!container || typeof ResizeObserver === 'undefined') return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const panels = Array.from(container.children).flatMap(panel => panel instanceof HTMLElement
      ? [{ panel, bounds: measure(panel), animation: undefined as Animation | undefined }]
      : [])

    const observer = new ResizeObserver(() => {
      for (const entry of panels) {
        const { panel, bounds: previous } = entry
        const next = measure(panel)
        entry.bounds = next
        const widthChanged = previous.width !== next.width
        const heightChanged = previous.height !== next.height
        if (reducedMotion.matches || !next.width || !next.height || (!widthChanged && !heightChanged)) continue

        entry.animation?.cancel()
        entry.animation = panel.animate([
          {
            transformOrigin: 'top left',
            transform: `translate(${previous.left - next.left}px, ${previous.top - next.top}px) scale(${previous.width / next.width}, ${previous.height / next.height})`,
          },
          { transformOrigin: 'top left', transform: 'none' },
        ], { duration: 260, easing: 'cubic-bezier(0.2, 0.75, 0.25, 1)' })
      }
    })

    observer.observe(container)
    for (const { panel } of panels) observer.observe(panel)
    return () => {
      observer.disconnect()
      for (const { animation } of panels) animation?.cancel()
    }
  }, [ref])
}
