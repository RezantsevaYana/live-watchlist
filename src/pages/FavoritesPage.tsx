import { useGetCoinsQuery } from '../api/binance'
import { useAppSelector } from '../store/hooks'
import style from "./CoinsPage.module.css";
import CoinTableSkeleton from "../components/CoinTable/CoinTableSkeleton.tsx";
import CoinTable from "../components/CoinTable/CoinTable.tsx";


function FavoritesPage() {
  const { data: coins = [], isLoading,  error} = useGetCoinsQuery();

  const favoriteSymbols = useAppSelector(
    (state) => state.favorites.symbols,
  )

    const favoriteCoins = coins.filter((coin) =>
        favoriteSymbols.includes(coin.symbol),
    );

    return (
      <>
          <h1>Избранное</h1>

          <div className={style.listContainer}>
              {isLoading && <CoinTableSkeleton />}

              {error && <p role="alert">Не удалось загрузить монеты.</p>}

              {!isLoading && !error && (
                  favoriteCoins.length > 0
                      ? <CoinTable coins={favoriteCoins} />
                      : <p>Список избранного пуст</p>
              )}
          </div>
      </>
  )
}

export default FavoritesPage;
