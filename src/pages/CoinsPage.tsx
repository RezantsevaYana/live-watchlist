import style from './CoinsPage.module.css';
import { useGetCoinsQuery } from '../api/binance';
import CoinTable from "../components/CoinTable/CoinTable.tsx";
import CoinTableSkeleton from '../components/CoinTable/CoinTableSkeleton';


function CoinsPage() {
  const { data: coins = [], isLoading, error } = useGetCoinsQuery()

  return (
    <>
      <h1>Все монеты</h1>

      <div className={style.listContainer}>
        {isLoading && <CoinTableSkeleton />}

        {error && <p role="alert">Не удалось загрузить монеты.</p>}

        {!isLoading && !error && <CoinTable coins={coins} />}
      </div>
    </>
  )
}

export default CoinsPage;
