import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { campersAPI } from '../../services/api'

// Async thunks
export const fetchCampers = createAsyncThunk(
  'campers/fetchCampers',
  async ({ page = 1, limit = 4, filters = {} }, { rejectWithValue }) => {
    try {
      const response = await campersAPI.getCampers({ page, limit, ...filters })
      return { data: response.data.items || response.data, page }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const fetchCamperById = createAsyncThunk(
  'campers/fetchCamperById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await campersAPI.getCamperById(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const campersSlice = createSlice({
  name: 'campers',
  initialState: {
    items: [],
    currentCamper: null,
    loading: false,
    error: null,
    currentPage: 1,
    hasMore: true,
  },
  reducers: {
    clearCampers: (state) => {
      state.items = []
      state.currentPage = 1
      state.hasMore = true
    },
    clearCurrentCamper: (state) => {
      state.currentCamper = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch campers
      .addCase(fetchCampers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCampers.fulfilled, (state, action) => {
        state.loading = false
        const { data, page } = action.payload
        
        if (page === 1) {
          state.items = data
        } else {
          state.items = [...state.items, ...data]
        }
        
        state.currentPage = page
        state.hasMore = data.length === 4 // Assuming 4 items per page
      })
      .addCase(fetchCampers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Fetch camper by ID
      .addCase(fetchCamperById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCamperById.fulfilled, (state, action) => {
        state.loading = false
        state.currentCamper = action.payload
      })
      .addCase(fetchCamperById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearCampers, clearCurrentCamper, clearError } = campersSlice.actions
export default campersSlice.reducer
