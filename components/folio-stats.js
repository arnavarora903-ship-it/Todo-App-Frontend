import styles from '../styles/folio-stats.module.css'

export default function FolioStats({ todos, todoMeta }) {
  const meta = todoMeta || {}
  const total = todos.length
  const completed = todos.filter((todo) => todo.completed).length
  const active = total - completed
  const highPriority = todos.filter((todo) => {
    return meta[todo.id] && meta[todo.id].priority === 'high'
  }).length

  const cards = [
    { label: 'Total', value: total },
    { label: 'Active', value: active },
    { label: 'High', value: highPriority },
    { label: 'Completed', value: completed }
  ]

  return (
    <section className={styles.grid} aria-label="Task statistics">
      {cards.map((card) => (
        <article key={card.label} className={styles.card}>
          <p className={styles.value}>{card.value}</p>
          <p className={styles.label}>{card.label}</p>
        </article>
      ))}
    </section>
  )
}
