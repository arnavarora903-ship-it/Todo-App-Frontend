import styles from '../styles/estate-intro.module.css'

export default function EstateIntro() {
  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date())

  return (
    <section className={styles.introCard}>
      <p className={styles.label}>Estate Briefing</p>
      <h2 className={styles.headline}>First Full stack application ⬆️👍😄</h2>
      <p className={styles.description}>
        Keep your list neat, prioritize with intent, and close the day with a complete ledger.
      </p>
      <p className={styles.dateLine}>{today}</p>
    </section>
  )
}
