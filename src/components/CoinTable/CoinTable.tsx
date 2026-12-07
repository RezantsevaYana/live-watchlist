import type { Coin } from "../../types/coin.ts";
import styles from './CoinTable.module.css';
import CoinRow  from "../coinRow/CoinRow.tsx";

interface CoinTableProps {
  coins: Coin[];
}

function CoinTable({coins}: CoinTableProps) {
  return(
    <ul className={styles.coinList}>
      {
        coins.map((coin) => (
          <CoinRow coin={coin} key={coin.symbol} />
        ))
      }
    </ul>
  )
}

export default CoinTable;
