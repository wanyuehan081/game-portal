import { Link } from 'react-router-dom'
import { difficultyLabels, categoryLabels } from '../../data/games'
import styles from './GameCard.module.css'

export function GameCard({ game }) {
  const difficultyClass = {
    easy: styles.difficultyEasy,
    medium: styles.difficultyMedium,
    hard: styles.difficultyHard
  }[game.difficulty]

  return (
    <Link to={`/game/${game.id}`} className={styles.card}>
      <img
        src={game.thumbnail}
        alt={game.name}
        className={styles.thumbnail}
        loading="lazy"
      />
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3 className={styles.name}>{game.name}</h3>
          <span className={`${styles.difficulty} ${difficultyClass}`}>
            {difficultyLabels[game.difficulty]}
          </span>
        </div>
        <p className={styles.description}>{game.description}</p>
        <span className={styles.category}>
          {categoryLabels[game.category]}
        </span>
      </div>
    </Link>
  )
}