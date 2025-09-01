import { createSlice } from '@reduxjs/toolkit'

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    location: '',
    form: '', // van, fully-integrated, alcove
    features: {
      AC: false,
      transmission: '', // automatic, manual
      kitchen: false,
      TV: false,
      bathroom: false,
      refrigerator: false,
      microwave: false,
      gas: false,
      water: false,
    },
  },
  reducers: {
    setLocation: (state, action) => {
      state.location = action.payload
    },
    setForm: (state, action) => {
      state.form = action.payload
    },
    toggleFeature: (state, action) => {
      const { feature, value } = action.payload
      if (feature === 'transmission') {
        state.features.transmission = value
      } else {
        state.features[feature] = !state.features[feature]
      }
    },
    clearFilters: (state) => {
      state.location = ''
      state.form = ''
      state.features = {
        AC: false,
        transmission: '',
        kitchen: false,
        TV: false,
        bathroom: false,
        refrigerator: false,
        microwave: false,
        gas: false,
        water: false,
      }
    },
  },
})

export const { setLocation, setForm, toggleFeature, clearFilters } = filtersSlice.actions
export default filtersSlice.reducer
