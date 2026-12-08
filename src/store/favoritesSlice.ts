import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface FavoritesState {
  symbols: string[]
}

const initialState: FavoritesState = {
  symbols: [],
}


const favoriteSlice = createSlice({
  name: 'favorites',
  initialState,

  reducers: {
    toggleFavorites(state, action: PayloadAction<string>) {
      if (!state.symbols.includes(action.payload)) {
        state.symbols.push(action.payload)
      } else {
        state.symbols = state.symbols.filter(
          (symbol) => symbol !== action.payload,
        )
      }
    }
  }
})

export const { toggleFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;
