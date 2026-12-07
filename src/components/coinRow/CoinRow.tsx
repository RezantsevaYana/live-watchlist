import type { Coin } from "../../types/coin.ts";
import styles from './Coin.module.css';
import Button from "../ui/Button.tsx";
import { Star } from 'lucide-react'


interface CoinRowProps {
  coin: Coin
}

function CoinRow({ coin } : CoinRowProps) {
  const onClickButton = () => {
    console.log('добавлена в избранное');
  }

  return (
    <li className={styles.coin}>
      <div className={styles.details}>
        <p className={styles.coinName}>{coin.symbol}</p>
        <p className={styles.coinPrice}>
          {coin.price}<span className={styles.currency}>USDT</span>
        </p>
      </div>
      <Button
        icon={<Star />}
        variant="secondary"
        className={styles.favoriteButton}
        aria-label={`Добавить ${coin.symbol} в избранное`}
        onClick={onClickButton}
      />
    </li>
  )
};

export default CoinRow;
