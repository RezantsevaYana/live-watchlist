import { Outlet } from 'react-router'
import Header from './Header'
import Sidebar from './Sidebar'
import styles from './Layout.module.css'

function Layout() {
  return (
    <div className={styles.layout}>
      <a className={styles.skipLink} href="#main-content">К содержимому</a>
      <Header />
      <div className={styles.body}>
        <Sidebar />
        <main id="main-content" className={styles.content} tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout;
