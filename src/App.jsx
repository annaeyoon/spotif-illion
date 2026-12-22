import { useEffect, useMemo, useRef, useState } from 'react'
import { POINTS, TIER_LABEL, pickPrompts, scoreAnswer, todayKey } from './prompts'
import './App.css'

const EMOJI = { common: '⬜', uncommon: '🟧', rare: '🟥', unknown: '🟨' }
const ROUNDS = 7
const MAX_SCORE = ROUNDS * POINTS.rare

function crateDepth(score) {
  if (score < 15) return 'Radio rotation'
  if (score < 30) return 'Record store racks'
  if (score < 45) return 'Bottom of the crate'
  return 'Basement tapes'
}

function loadSaved(key) {
  try {
    return JSON.parse(localStorage.getItem(`deepcuts:${key}`)) || []
  } catch {
    return []
  }
}

function save(key, answers) {
  try {
    localStorage.setItem(`deepcuts:${key}`, JSON.stringify(answers))
  } catch {
    /* storage unavailable: game still works in memory */
  }
}

export default function App() {
  const daily = todayKey()
  const [seed, setSeed] = useState(daily)
  const isDaily = seed === daily
  const prompts = useMemo(() => pickPrompts(seed, ROUNDS), [seed])

  const [answers, setAnswers] = useState(() => (isDaily ? loadSaved(daily) : []))
  const [input, setInput] = useState('')
  const [note, setNote] = useState('')
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)

  const round = answers.length
  const done = round >= ROUNDS
  const score = answers.reduce((sum, a) => sum + a.points, 0)

  useEffect(() => {
    if (isDaily) save(seed, answers)
  }, [answers, seed, isDaily])

  useEffect(() => {
    inputRef.current?.focus()
  }, [round, seed])

  function submit(e) {
    e.preventDefault()
    const result = scoreAnswer(prompts[round], input)
    if (result.invalid) {
      setNote(result.note)
      return
    }
    setNote('')
    setAnswers([...answers, { text: input.trim(), tier: result.tier, points: result.points }])
    setInput('')
  }

  function practice() {
    setSeed(`practice-${Date.now()}`)
    setAnswers([])
    setInput('')
    setNote('')
    setCopied(false)
  }

  function backToDaily() {
    setSeed(daily)
    setAnswers(loadSaved(daily))
    setInput('')
    setNote('')
    setCopied(false)
  }

  async function share() {
    const grid = answers.map((a) => EMOJI[a.tier]).join('')
    const title = isDaily ? `Deep Cuts ${daily}` : 'Deep Cuts (practice)'
    const text = `${title}\n${grid}\n${score}/${MAX_SCORE} · ${crateDepth(score)}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setNote('Could not copy. Select the grid and copy it manually.')
    }
  }

  return (
    <main className="app">
      <header className="header">
        <h1>
          Deep <span>Cuts</span>
        </h1>
        <p className="tagline">
          Seven prompts. The more obscure your answer, the deeper you dig.
        </p>
      </header>

      <div className="progress" aria-label={`Round ${Math.min(round + 1, ROUNDS)} of ${ROUNDS}`}>
        {Array.from({ length: ROUNDS }, (_, i) => (
          <span
            key={i}
            className={`pip ${answers[i] ? `pip-${answers[i].tier}` : i === round ? 'pip-now' : ''}`}
          />
        ))}
      </div>

      {!done ? (
        <form className="card" onSubmit={submit}>
          <p className="round">
            {round + 1} / {ROUNDS}
          </p>
          <h2 className="prompt">{prompts[round].text}</h2>
          <div className="row">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your answer…"
              autoComplete="off"
              spellCheck="false"
            />
            <button type="submit">Dig</button>
          </div>
          {note && <p className="note">{note}</p>}
        </form>
      ) : (
        <section className="card result">
          <p className="round">{isDaily ? `Daily · ${daily}` : 'Practice round'}</p>
          <h2 className="depth">{crateDepth(score)}</h2>
          <p className="score">
            {score} <small>/ {MAX_SCORE}</small>
          </p>
          <p className="grid">{answers.map((a) => EMOJI[a.tier]).join('')}</p>
          <div className="row">
            <button onClick={share}>{copied ? 'Copied!' : 'Share result'}</button>
            <button className="ghost" onClick={practice}>
              Practice round
            </button>
            {!isDaily && (
              <button className="ghost" onClick={backToDaily}>
                Back to daily
              </button>
            )}
          </div>
          {isDaily && <p className="note">Come back tomorrow for a new set.</p>}
        </section>
      )}

      {answers.length > 0 && (
        <ol className="history">
          {answers.map((a, i) => (
            <li key={i} className={`tier-${a.tier}`}>
              <span className="what">
                <strong>{a.text}</strong>
                <em>{prompts[i].text}</em>
              </span>
              <span className="badge">
                {TIER_LABEL[a.tier]} · +{a.points}
              </span>
            </li>
          ))}
        </ol>
      )}

      {!isDaily && !done && (
        <button className="ghost small" onClick={backToDaily}>
          ← Back to daily
        </button>
      )}
    </main>
  )
}