import { configureStore } from '@reduxjs/toolkit';
import { binanceApi } from '../api/binance';
import favoritesReducar from './favoritesSlice.ts';

export const store = configureStore({
  reducer: {
    [binanceApi.reducerPath]: binanceApi.reducer,
    favorites: favoritesReducar,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(binanceApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

