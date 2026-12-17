const Selected = ({ anecdote, votes }) => (
  <div className="anecdote-card">
    <h3>Anegdota</h3>
    <blockquote>{anecdote}</blockquote>
    <p>Głosy: {votes}</p>
  </div>
)

export default Selected
