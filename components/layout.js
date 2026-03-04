import { useEffect, useState } from 'react'
import styles from '../styles/layout.module.css'

export default function Layout(props) {
  const [theme, setTheme] = useState('day')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('todo-theme')
    if (savedTheme === 'night') {
      setTheme('night')
      document.documentElement.setAttribute('data-theme', 'night')
    }
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'day' ? 'night' : 'day'
    setTheme(nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
    window.localStorage.setItem('todo-theme', nextTheme)
  }

  return (
    <div className={styles.page}>
      <div className={styles.ambientGlow} aria-hidden="true" />
      <main className={styles.layout}>
        <header className={styles.hero}>
          <p className={styles.kicker}>The Grand Ledger</p>
          <h1 className={styles.title}>To Do Registry</h1>
          <p className={styles.subtitle}>
            A stately board for daily obligations, captured with timeless discipline.
          </p>
          <button className={styles.themeToggle} onClick={toggleTheme}>
            {theme === 'day' ? 'Night Mode' : 'Day Mode'}
          </button>
        </header>
        {props.children}
      </main>
    </div>
  )
}
