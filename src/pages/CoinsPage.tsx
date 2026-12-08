import style from './CoinsPage.module.css';
import {useState} from "react";
import {Search} from "lucide-react";
import {useGetCoinsQuery} from '../api/binance';
import CoinTable from "../components/CoinTable/CoinTable.tsx";
import CoinTableSkeleton from '../components/CoinTable/CoinTableSkeleton';
import Input from "../components/ui/Input.tsx";


function CoinsPage() {
    const {data: coins = [], isLoading, error} = useGetCoinsQuery();

    const [search, setSearch] = useState('');

    const filteredCoins = coins.filter((coin) => {
        return coin.symbol.toLowerCase().includes(search.trim().toLowerCase())
    });

    return (
        <>
            <h1>Все монеты</h1>

            <Input
                type="search"
                icon={<Search/>}
                placeholder="Найти монету"
                aria-label="Поиск монет"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <div className={style.listContainer}>
                {isLoading && <CoinTableSkeleton/>}

                {error && <p role="alert">Не удалось загрузить монеты.</p>}

                {!isLoading && !error && (
                    filteredCoins.length > 0
                        ? <CoinTable coins={filteredCoins} />
                        : <p>Монеты не найдены</p>
                )}

            </div>
        </>
    )
}

export default CoinsPage;
