import { Link, useLocation } from 'react-router-dom'
import { Gamepad2 } from 'lucide-react'
import styles from './Header.module.css'

export function Header() {
  const location = useLocation()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Gamepad2 size={24} color="white" />
          </div>
          <span>月寒小屋</span>
        </Link>
        <nav className={styles.nav}>
          <Link
            to="/"
            className={`${styles.navLink} ${location.pathname === '/' ? styles.navLinkActive : ''}`}
          >
            首页
          </Link>
        </nav>
      </div>
    </header>
  )
}