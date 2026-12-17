import { useState } from 'react'
import Selected from './Select'

const sayings = [
  'If it hurts, do it more often.',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
  'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
  'The only way to go fast, is to go well.',
]

const Anecdotes = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [votes, setVotes] = useState(() => sayings.map(() => 0))

  const showAnother = () => {
    setCurrentIndex(previous => {
      if (sayings.length < 2) return previous
      let candidate = previous
      while (candidate === previous) {
        candidate = Math.floor(Math.random() * sayings.length)
      }
      return candidate
    })
  }

  const voteForCurrent = () => {
    setVotes(previous => previous.map((count, index) =>
      index === currentIndex ? count + 1 : count
    ))
  }

  const leadingIndex = votes.reduce(
    (best, count, index) => count > votes[best] ? index : best,
    0
  )

  return (
    <section className="project-panel">
      <h2>Anegdoty ze świata programowania</h2>
      <Selected
        anecdote={sayings[currentIndex]}
        votes={votes[currentIndex]}
      />
      <div className="button-row">
        <button type="button" onClick={showAnother}>Następna anegdota</button>
        <button type="button" onClick={voteForCurrent}>Głosuj</button>
      </div>
      <section className="top-anecdote">
        <h3>Anegdota z największą liczbą głosów</h3>
        <p>{sayings[leadingIndex]}</p>
        <p>Liczba głosów: {votes[leadingIndex]}</p>
      </section>
    </section>
  )
}

export default Anecdotes
