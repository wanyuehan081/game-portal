import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Gamepad2, Info } from 'lucide-react'
import { games, difficultyLabels } from '../../data/games'
import styles from './GameDetail.module.css'

export function GameDetail() {
  const { id } = useParams()
  const game = games.find(g => g.id === id)

  if (!game) {
    return (
      <div className={styles.notFound}>
        <h2 className={styles.notFoundTitle}>游戏未找到</h2>
        <p className={styles.notFoundText}>抱歉，找不到这个游戏呢</p>
        <Link to="/" className={styles.backButton}>
          <ArrowLeft size={18} />
          返回首页
        </Link>
      </div>
    )
  }

  const difficultyClass = {
    easy: styles.difficultyEasy,
    medium: styles.difficultyMedium,
    hard: styles.difficultyHard
  }[game.difficulty]

  return (
    <div className={styles.container}>
      <Link to="/" className={styles.backButton}>
        <ArrowLeft size={18} />
        返回首页
      </Link>

      <div className={styles.gameHeader}>
        <h1 className={styles.gameTitle}>{game.name}</h1>
        <span className={`${styles.difficulty} ${difficultyClass}`}>
          {difficultyLabels[game.difficulty]}
        </span>
      </div>

      <div className={styles.gameFrame}>
        <iframe
          src={game.url}
          className={styles.frame}
          title={game.name}
          allow="gamepad"
        />
      </div>

      <div className={styles.info}>
        <h3 className={styles.infoTitle}>
          <Info size={20} className={styles.infoIcon} />
          操作说明
        </h3>
        <p className={styles.controls}>{game.controls}</p>
      </div>
    </div>
  )
}