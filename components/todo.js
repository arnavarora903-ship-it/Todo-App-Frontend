import Image from 'next/image'
import styles from '../styles/todo.module.css'

export default function ToDo(props) {
  const { todo, meta, onChange, onDelete, onMetaChange, rowIndex } = props
  const rowClasses = [
    styles.toDoRow,
    todo.completed ? styles.completedRow : ''
  ].filter(Boolean).join(' ')

  return (
    <div className={rowClasses} key={todo.id} style={{ animationDelay: `${rowIndex * 70}ms` }}>
      <div className={styles.mainRow}>
        <input
          className={styles.toDoCheckbox}
          name="completed"
          type="checkbox"
          checked={todo.completed}
          value={todo.completed}
          onChange={(e) => onChange(e, todo.id)}
        />
        <input
          className={`${styles.todoInput} ${todo.completed ? styles.completedText : ''}`}
          autoComplete='off'
          name="name"
          type="text"
          value={todo.name}
          onChange={(e) => onChange(e, todo.id)}
        />
        <span className={`${styles.priorityBadge} ${styles[`priority_${meta.priority}`]}`}>
          {meta.priority}
        </span>
        <button
          className={styles.deleteBtn}
          aria-label={`Delete ${todo.name}`}
          onClick={() => onDelete(todo.id)}>
          <Image src="/delete-outline.svg" width={20} height={20} alt="" />
        </button>
      </div>
      <div className={styles.metaRow}>
        <label className={styles.metaLabel}>
          Priority
          <select
            className={styles.metaSelect}
            value={meta.priority}
            onChange={(e) => onMetaChange(todo.id, { priority: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="standard">Standard</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className={styles.metaLabel}>
          Due date
          <input
            className={styles.metaDate}
            type="date"
            value={meta.dueDate}
            onChange={(e) => onMetaChange(todo.id, { dueDate: e.target.value })}
          />
        </label>
      </div>
      <button
        className={styles.deleteBtnMobile}
        aria-label={`Delete ${todo.name}`}
        onClick={() => onDelete(todo.id)}>
        <Image src="/delete-outline.svg" width={20} height={20} alt="" />
      </button>
    </div>
  )
}
