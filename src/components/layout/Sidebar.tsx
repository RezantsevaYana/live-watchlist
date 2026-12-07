import { NavLink } from 'react-router'
import styles from './Layout.module.css'

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav aria-label="Основная навигация" className={styles.navigation}>
        <NavLink to="/" end className={({ isActive }) =>
          isActive ? `${styles.link} ${styles.active}` : styles.link
        }>
          Все монеты
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) =>
          isActive ? `${styles.link} ${styles.active}` : styles.link
        }>
          Избранное
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
