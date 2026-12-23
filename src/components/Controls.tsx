import { useCallback, useEffect } from 'react'
import { useBingoStore } from '../store/bingoStore'
import { MAX_NUMBER } from '../utils/bingo'

export default function Controls() {
  const draw = useBingoStore((s) => s.draw)
  const bingo = useBingoStore((s) => s.bingo)
  const undoBingo = useBingoStore((s) => s.undoBingo)
  const newRound = useBingoStore((s) => s.newRound)
  const drawnCount = useBingoStore((s) => s.drawn.length)
  const bingoCount = useBingoStore((s) => s.bingoCount)
  const allDrawn = drawnCount >= MAX_NUMBER

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen()
    } else {
      void document.documentElement.requestFullscreen()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) {
        return
      }
      if (e.code === 'Space') {
        e.preventDefault()
        draw()
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen()
      } else if (e.key === 'b' || e.key === 'B') {
        bingo()
      } else if (e.key === 'u' || e.key === 'U') {
        undoBingo()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [draw, bingo, undoBingo, toggleFullscreen])

  const handleNewRound = () => {
    if (window.confirm('Aktuelle Runde zurücksetzen? Alle gezogenen Zahlen dieser Runde gehen verloren.')) {
      newRound()
    }
  }

  return (
    <div className="controls">
      <button className="btn btn-primary" onClick={draw} disabled={allDrawn}>
        <span className="label-full">{allDrawn ? 'Alle Zahlen gezogen' : 'Nächste Zahl (Leertaste)'}</span>
        <span className="label-compact">{allDrawn ? 'Alle gezogen' : 'Zahl ziehen'}</span>
      </button>
      <button className="btn btn-bingo" onClick={bingo}>
        <span className="label-full">Bingo! (B)</span>
        <span className="label-compact">Bingo!</span>
      </button>
      <button
        className="btn"
        onClick={undoBingo}
        disabled={bingoCount === 0}
        title="Letztes Bingo zurücknehmen"
        aria-label="Letztes Bingo zurücknehmen"
      >
        <span className="label-full">Bingo rückgängig (U)</span>
        <span className="label-compact">Zurück</span>
      </button>
      <button className="btn" onClick={toggleFullscreen} aria-label="Vollbild umschalten">
        <span className="label-full">Vollbild (F)</span>
        <span className="label-compact">Vollbild</span>
      </button>
      <button className="btn btn-danger" onClick={handleNewRound}>
        Neue Runde
      </button>
    </div>
  )
}
