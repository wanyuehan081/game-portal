import { Sparkles, Puzzle, Ghost } from 'lucide-react'
import { GameCard } from '../../components/GameCard'
import { games } from '../../data/games'
import styles from './Home.module.css'

export function Home() {
  return (
    <div>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          欢迎来到<span className={styles.titleAccent}>月寒小屋</span>
        </h1>
        <p className={styles.subtitle}>
          这里有各种有趣的小游戏，快来挑战一下吧！
        </p>
        <div className={styles.decorations}>
          <span className={styles.decoration}>🎮</span>
          <span className={styles.decoration}>🎯</span>
          <span className={styles.decoration}>🧩</span>
          <span className={styles.decoration}>🌟</span>
        </div>
      </section>

      <section>
        <h2 className={styles.sectionTitle}>
          <Puzzle size={24} className={styles.sectionIcon} />
          游戏列表
        </h2>
        {games.length > 0 ? (
          <div className={styles.grid}>
            {games.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <Ghost size={48} />
            <p>暂无游戏，敬请期待！</p>
          </div>
        )}
      </section>
    </div>
  )
}