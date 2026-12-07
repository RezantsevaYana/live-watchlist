import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Coin } from '../types/coin';

const symbols = [
  'BTCUSDT',
  'ETHUSDT',
  'SOLUSDT',
  'BNBUSDT',
  'XRPUSDT',
  'ADAUSDT',
]

export const binanceApi = createApi({
  reducerPath: 'binanceApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://data-api.binance.vision/api/v3/',
  }),

  endpoints: (builder) => ({
    getCoins: builder.query<Coin[], void>({
      query: () => ({
        url: 'ticker/price',
        method: 'GET',
        params: {
          symbols: JSON.stringify(symbols),
        },
      }),
    }),
  }),
})

export const { useGetCoinsQuery } = binanceApi

