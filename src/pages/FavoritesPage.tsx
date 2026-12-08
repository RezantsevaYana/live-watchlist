import {useGetCoinsQuery} from '../api/binance'
import {useAppSelector} from '../store/hooks'
import style from "./CoinsPage.module.css";
import CoinTableSkeleton from "../components/CoinTable/CoinTableSkeleton.tsx";
import CoinTable from "../components/CoinTable/CoinTable.tsx";
import {Search} from "lucide-react";
import Input from "../components/ui/Input.tsx";
import {useState} from "react";


function FavoritesPage() {
    const {data: coins = [], isLoading, error} = useGetCoinsQuery();

    const [search, setSearch] = useState('');


    const favoriteSymbols = useAppSelector(
        (state) => state.favorites.symbols,
    )

    const favoriteCoins = coins.filter((coin) =>
        favoriteSymbols.includes(coin.symbol),
    );

    const filteredCoins = favoriteCoins.filter((coin) => {
        return coin.symbol.toLowerCase().includes(search.trim().toLowerCase())
    });

    return (
        <>
            <h1>Избранное</h1>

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
                    favoriteCoins.length === 0
                        ? <p>Список избранного пуст</p>
                        : filteredCoins.length === 0
                            ? <p>По вашему запросу монеты не найдены</p>
                            : <CoinTable coins={filteredCoins}/>
                )}

            </div>
        </>
    )
}

export default FavoritesPage;
