import { useBingoStore } from '../store/bingoStore'
import { formatDrawnNumber, MAX_NUMBER } from '../utils/bingo'

export default function CurrentNumber() {
  const drawn = useBingoStore((s) => s.drawn)
  const draw = useBingoStore((s) => s.draw)
  const last = drawn[drawn.length - 1]
  const allDrawn = drawn.length >= MAX_NUMBER
  const hint = allDrawn
    ? 'Alle 75 Zahlen wurden gezogen'
    : last === undefined
      ? 'Tippen, klicken oder Leertaste für die erste Zahl'
      : 'Tippen, klicken oder Leertaste für die nächste Zahl'

  return (
    <section className="current-number" aria-label="Aktuelle Ziehung">
      <button type="button" className="current-number-button" onClick={draw} disabled={allDrawn}>
        <span className="current-number-display" aria-live="polite" aria-atomic="true">
          {last === undefined ? (
            <span className="current-number-empty">Noch keine Zahl gezogen</span>
          ) : (
            <span key={last} className="current-number-value">
              {formatDrawnNumber(last)}
            </span>
          )}
        </span>
        <span className="current-number-hint">{hint}</span>
      </button>
    </section>
  )
}
