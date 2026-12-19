import {
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

export type AnimatedListItem = {
  id: string
  title: string
  description?: string
  meta?: string
}

export type AnimatedListProps = {
  items: AnimatedListItem[]
  onItemSelect?: (item: AnimatedListItem, index: number) => void
  renderAction?: (item: AnimatedListItem) => ReactNode
  className?: string
  ariaLabel?: string
}

function Row({
  item,
  index,
  selected,
  onActivate,
  onSelect,
  action,
}: {
  item: AnimatedListItem
  index: number
  selected: boolean
  onActivate: () => void
  onSelect: () => void
  action?: ReactNode
}) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduced = useReducedMotion()

  return (
    <motion.li
      ref={ref}
      initial={reduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
      animate={
        reduced || inView
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.96, y: 14 }
      }
      transition={{ duration: 0.35, delay: reduced ? 0 : (index % 7) * 0.05 }}
    >
      <button
        type="button"
        data-list-item
        onClick={onSelect}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        className="relative flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left sm:gap-6 sm:px-6 sm:py-5"
      >
        {selected && (
          <motion.span
            layoutId="animated-list-highlight"
            aria-hidden
            className="absolute inset-0 rounded-2xl border border-brand/40 bg-brand/10"
            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
          />
        )}
        <span
          aria-hidden
          className={`relative font-display text-2xl font-black tabular-nums sm:text-3xl ${
            selected ? 'text-brand' : 'text-black/25 dark:text-white/25'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="relative min-w-0 flex-1">
          <span className="block text-base font-bold sm:text-lg">
            {item.title}
          </span>
          {item.description && (
            <span className="mt-1 block text-sm text-black/65 dark:text-white/65">
              {item.description}
            </span>
          )}
          {item.meta && (
            <span className="mt-2 block text-sm font-semibold text-brand sm:hidden">
              {item.meta}
            </span>
          )}
        </span>
        {item.meta && (
          <span className="relative hidden shrink-0 text-sm font-semibold text-brand sm:block">
            {item.meta}
          </span>
        )}
        {action && <span className="relative shrink-0">{action}</span>}
      </button>
    </motion.li>
  )
}

/**
 * AnimatedList (React Bits): lista vertical com entrada escalonada ao rolar,
 * destaque deslizante no hover/foco e navegação por teclado (cima/baixo).
 */
export default function AnimatedList({
  items,
  onItemSelect,
  renderAction,
  className,
  ariaLabel,
}: AnimatedListProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>(
        '[data-list-item]',
      ) ?? [],
    )
    const current = buttons.findIndex(b => b === document.activeElement)
    const step = e.key === 'ArrowDown' ? 1 : -1
    const next = Math.min(buttons.length - 1, Math.max(0, current + step))
    buttons[next]?.focus()
  }

  return (
    <ul
      ref={listRef}
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      onMouseLeave={() => setSelected(null)}
      className={`space-y-1 ${className ?? ''}`}
    >
      {items.map((item, i) => (
        <Row
          key={item.id}
          item={item}
          index={i}
          selected={selected === i}
          onActivate={() => setSelected(i)}
          onSelect={() => onItemSelect?.(item, i)}
          action={renderAction?.(item)}
        />
      ))}
    </ul>
  )
}
