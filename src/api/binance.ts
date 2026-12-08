import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Coin, CombinedMiniTickerMessage } from '../types/coin';
import { symbols } from './symbols';

function isMiniTickerMessage(value: unknown): value is CombinedMiniTickerMessage {
  if (typeof value !== 'object' || value === null || !('data' in value)) {
    return false
  }

  const data = value.data

  return (
    'stream' in value && typeof value.stream === 'string' &&
    typeof data === 'object' && data !== null &&
    's' in data && typeof data.s === 'string' &&
    'c' in data && typeof data.c === 'string'
  )
}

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
      async onCacheEntryAdded(
        _arg,
        { cacheDataLoaded, cacheEntryRemoved, updateCachedData },
      ) {
        // Сначала ждём начальные цены от REST — обновлять будем готовый массив.
        try {
          await cacheDataLoaded
        } catch {
          // Запись кеша могла удалиться раньше, чем загрузились данные.
          return
        }

        const streams = symbols
          .map((symbol) => `${symbol.toLowerCase()}@miniTicker`)
          .join('/')

        const socket = new WebSocket(
          `wss://stream.binance.com:9443/stream?streams=${streams}`,
        )

        socket.onmessage = (event: MessageEvent<string>) => {
          let message: unknown

          try {
            message = JSON.parse(event.data)
          } catch {
            return
          }

          // Проверяем реальные данные, а не только описываем ожидаемый тип.
          if (!isMiniTickerMessage(message)) return

          const { s: symbol, c: price } = message.data

          updateCachedData((draft) => {
            const coin = draft.find((item) => item.symbol === symbol)
            if (coin) coin.price = price
          })
        }

        // Соединение живёт вместе с кешем, а не с конкретной страницей.
        try {
          await cacheEntryRemoved
        } finally {
          socket.onmessage = null
          socket.close()
        }
      },
    }),
  }),
})

export const { useGetCoinsQuery } = binanceApi

