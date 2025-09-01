import { createSlice } from '@reduxjs/toolkit'

// Load favorites from localStorage
const loadFavoritesFromStorage = () => {
  try {
    const favorites = localStorage.getItem('travelTrucksFavorites')
    return favorites ? JSON.parse(favorites) : []
  } catch (error) {
    console.error('Error loading favorites from localStorage:', error)
    return []
  }
}

// Save favorites to localStorage
const saveFavoritesToStorage = (favorites) => {
  try {
    localStorage.setItem('travelTrucksFavorites', JSON.stringify(favorites))
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error)
  }
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: loadFavoritesFromStorage(),
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const camperId = action.payload
      const isAlreadyFavorite = state.items.includes(camperId)
      
      if (isAlreadyFavorite) {
        state.items = state.items.filter(id => id !== camperId)
      } else {
        state.items.push(camperId)
      }
      
      // Save to localStorage
      saveFavoritesToStorage(state.items)
    },
    clearFavorites: (state) => {
      state.items = []
      saveFavoritesToStorage([])
    },
  },
})

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
