import { GripVertical } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { useI18n } from '../i18n/index.ts'
import { moveItem } from '../utils/array.ts'

const GAP = 8

interface Props<T> {
  items: readonly T[]
  getId: (item: T) => string
  onReorder: (items: T[]) => void
  renderItem: (item: T, index: number) => ReactNode
}

interface Drag {
  index: number
  startY: number
  dy: number
  over: number
  slots: { top: number; bottom: number }[]
  shift: number
}

/**
 * Lista reordenável por arrastar e soltar (mouse e toque) usando Pointer Events.
 * Também aceita teclado (setas) na alça. Não depende de bibliotecas externas.
 * Durante o arraste o DOM não é reordenado; apenas transformadas são aplicadas.
 */
export default function SortableList<T>({ items, getId, onReorder, renderItem }: Props<T>) {
  const { t } = useI18n()
  const rows = useRef(new Map<string, HTMLLIElement>())
  const [drag, setDrag] = useState<Drag | null>(null)

  function handleDown(e: PointerEvent<HTMLButtonElement>, index: number) {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const slots = items.map((item) => {
      const r = rows.current.get(getId(item))?.getBoundingClientRect()
      return { top: r?.top ?? 0, bottom: r?.bottom ?? 0 }
    })
    const self = slots[index]
    if (!self) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag({
      index,
      startY: e.clientY,
      dy: 0,
      over: index,
      slots,
      shift: self.bottom - self.top + GAP,
    })
  }

  function handleMove(e: PointerEvent<HTMLButtonElement>) {
    if (!drag) return
    const dy = e.clientY - drag.startY
    const self = drag.slots[drag.index]
    if (!self) return
    const center = (self.top + self.bottom) / 2 + dy
    let over = drag.index
    let best = Infinity
    drag.slots.forEach((s, i) => {
      const d = Math.abs((s.top + s.bottom) / 2 - center)
      if (d < best) {
        best = d
        over = i
      }
    })
    setDrag({ ...drag, dy, over })
  }

  function handleEnd(commit: boolean) {
    if (drag && commit && drag.over !== drag.index) {
      onReorder(moveItem(items, drag.index, drag.over))
    }
    setDrag(null)
  }

  function handleKey(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const target = index + (e.key === 'ArrowUp' ? -1 : 1)
      if (target >= 0 && target < items.length) onReorder(moveItem(items, index, target))
    }
  }

  function offsetFor(i: number): number {
    if (!drag) return 0
    if (i === drag.index) return drag.dy
    if (drag.index < i && i <= drag.over) return -drag.shift
    if (drag.over <= i && i < drag.index) return drag.shift
    return 0
  }

  return (
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => {
        const id = getId(item)
        const dragging = drag?.index === i
        return (
          <li
            key={id}
            ref={(el) => {
              if (el) rows.current.set(id, el)
              else rows.current.delete(id)
            }}
            style={{
              transform: `translateY(${offsetFor(i)}px)`,
              transition: dragging ? 'none' : drag ? 'transform 150ms ease' : 'none',
            }}
            className={`relative flex items-center gap-1 rounded-2xl border bg-surface pr-2 ${
              dragging
                ? 'z-10 border-accent shadow-xl shadow-black/50'
                : 'border-border'
            }`}
          >
            <button
              type="button"
              aria-label={t.setup.reorderAria(i + 1)}
              onPointerDown={(e) => handleDown(e, i)}
              onPointerMove={handleMove}
              onPointerUp={() => handleEnd(true)}
              onPointerCancel={() => handleEnd(false)}
              onKeyDown={(e) => handleKey(e, i)}
              className="flex size-12 shrink-0 cursor-grab touch-none items-center justify-center text-fg-muted active:cursor-grabbing"
            >
              <GripVertical className="size-5" aria-hidden="true" />
            </button>
            {renderItem(item, i)}
          </li>
        )
      })}
    </ul>
  )
}
