import type { Coin } from "../../types/coin.ts";
import styles from './Coin.module.css';
import Button from "../ui/Button.tsx";
import { Star } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { toggleFavorites } from '../../store/favoritesSlice'



interface CoinRowProps {
  coin: Coin
}

function CoinRow({ coin } : CoinRowProps) {
  const isFavorite = useAppSelector(
    (state) => state.favorites.symbols.includes(coin.symbol)
  );

  const dispatch = useAppDispatch();

  const onClickButton = () => {
    dispatch(toggleFavorites(coin.symbol))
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
        icon={<Star fill={isFavorite ? 'currentColor' : 'none'} />}
        variant="secondary"
        className={styles.favoriteButton}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `Удалить ${coin.symbol} из избранного`
            : `Добавить ${coin.symbol} в избранное`
        }
        onClick={onClickButton}
      />
    </li>
  )
};

export default CoinRow;
