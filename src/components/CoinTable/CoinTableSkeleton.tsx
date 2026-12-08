import styles from './CoinTable.module.css'
import rowStyles from '../coinRow/Coin.module.css'

function CoinTableSkeleton() {
  return (
    <div role="status" aria-label="Загружаем монеты">
      <ul className={styles.coinList} aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <li className={rowStyles.coin} key={index}>
            <div className={styles.skeletonDetails}>
              <span className={styles.skeletonName} />
              <span className={styles.skeletonPrice} />
            </div>

            <span className={styles.skeletonButton} />
          </li>
        ))}
      </ul>
    </div>

  )
}


export default CoinTableSkeleton;

