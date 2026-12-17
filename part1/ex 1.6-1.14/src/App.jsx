import { useState } from 'react'
import Anecdotes from './Anecdotes'

const FeedbackButton = ({ label, onClick }) => (
  <button type="button" onClick={onClick}>{label}</button>
)

const StatisticLine = ({ label, value }) => (
  <tr>
    <td>{label}</td>
    <td>{value}</td>
  </tr>
)

const Statistics = ({ good, neutral, bad }) => {
  const total = good + neutral + bad

  if (total === 0) {
    return <p>Brak opinii. Wybierz jedną z opcji powyżej.</p>
  }

  const average = (good - bad) / total
  const positiveShare = (good / total) * 100

  return (
    <section>
      <h3>Podsumowanie opinii</h3>
      <table>
        <tbody>
          <StatisticLine label="Dobre" value={good} />
          <StatisticLine label="Neutralne" value={neutral} />
          <StatisticLine label="Złe" value={bad} />
          <StatisticLine label="Łącznie" value={total} />
          <StatisticLine label="Średnia ocena" value={average.toFixed(2)} />
          <StatisticLine label="Pozytywne opinie" value={`${positiveShare.toFixed(1)}%`} />
        </tbody>
      </table>
    </section>
  )
}

const Unicafe = () => {
  const [feedback, setFeedback] = useState({ good: 0, neutral: 0, bad: 0 })

  const addFeedback = (kind) => {
    setFeedback(current => ({
      ...current,
      [kind]: current[kind] + 1,
    }))
  }

  return (
    <section className="project-panel">
      <h2>Unicafe – zbieranie opinii</h2>
      <p>Jak oceniasz dzisiejszą wizytę?</p>
      <div className="button-row">
        <FeedbackButton label="Dobra" onClick={() => addFeedback('good')} />
        <FeedbackButton label="Neutralna" onClick={() => addFeedback('neutral')} />
        <FeedbackButton label="Zła" onClick={() => addFeedback('bad')} />
      </div>
      <Statistics {...feedback} />
    </section>
  )
}

const App = () => (
  <main className="app">
    <h1>Ćwiczenia 1.6–1.14</h1>
    <Unicafe />
    <Anecdotes />
  </main>
)

export default App
