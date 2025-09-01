import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'

import { setLocation, setForm, toggleFeature, clearFilters } from '../../redux/slices/filtersSlice'

const Sidebar = styled.div`
  background-color: white;
  padding: 40px 32px;
  border-radius: 12px;
  height: fit-content;
  position: sticky;
  top: 88px;
`

const SidebarTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #101828;
  margin-bottom: 32px;
`

const FilterGroup = styled.div`
  margin-bottom: 32px;
  
  &:last-child {
    margin-bottom: 0;
  }
`

const FilterLabel = styled.label`
  display: block;
  font-size: 16px;
  font-weight: 500;
  color: #475467;
  margin-bottom: 12px;
`

const Input = styled.input`
  width: 100%;
  padding: 16px;
  border: 1px solid #dadde1;
  border-radius: 12px;
  font-size: 16px;
  color: #101828;
  
  &:focus {
    outline: none;
    border-color: #e44848;
  }
  
  &::placeholder {
    color: #9ca3af;
  }
`

const CheckboxGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  margin-top: 12px;
`

const CheckboxItem = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${props => props.$checked ? '#e44848' : '#dadde1'};
  background-color: ${props => props.$checked ? '#fff5f5' : 'white'};
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #e44848;
    background-color: #fff5f5;
  }
`

const Checkbox = styled.input`
  opacity: 0;
  position: absolute;
`

const CheckboxText = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.$checked ? '#e44848' : '#475467'};
`

const RadioGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin-top: 12px;
`

const RadioItem = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid ${props => props.$checked ? '#e44848' : '#dadde1'};
  background-color: ${props => props.$checked ? '#fff5f5' : 'white'};
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #e44848;
    background-color: #fff5f5;
  }
`

const RadioInput = styled.input`
  opacity: 0;
  position: absolute;
`

const RadioText = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: ${props => props.$checked ? '#e44848' : '#475467'};
`

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 32px;
`

const SearchButton = styled.button`
  background-color: #e44848;
  color: white;
  border: none;
  padding: 16px;
  border-radius: 200px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #d63031;
  }
  
  &:active {
    transform: scale(0.98);
  }
`

const ClearButton = styled.button`
  background-color: transparent;
  color: #475467;
  border: 1px solid #dadde1;
  padding: 12px;
  border-radius: 200px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #e44848;
    color: #e44848;
  }
`

const FilterSidebar = ({ onSearch }) => {
  const dispatch = useDispatch()
  const { location, form, features } = useSelector(state => state.filters)

  const handleLocationChange = (e) => {
    dispatch(setLocation(e.target.value))
  }

  const handleFormChange = (formType) => {
    dispatch(setForm(form === formType ? '' : formType))
  }

  const handleFeatureToggle = (feature) => {
    if (feature === 'transmission') {
      const newValue = features.transmission === 'automatic' ? '' : 'automatic'
      dispatch(toggleFeature({ feature: 'transmission', value: newValue }))
    } else {
      dispatch(toggleFeature({ feature }))
    }
  }

  const handleClearFilters = () => {
    dispatch(clearFilters())
  }

  const vehicleEquipment = [
    { key: 'AC', label: 'AC', icon: '❄️' },
    { key: 'transmission', label: 'Automatic', icon: '⚙️' },
    { key: 'kitchen', label: 'Kitchen', icon: '🍳' },
    { key: 'TV', label: 'TV', icon: '📺' },
    { key: 'bathroom', label: 'Bathroom', icon: '🚿' },
  ]

  const vehicleTypes = [
    { key: 'panelTruck', label: 'Van', icon: '🚐' },
    { key: 'fullyIntegrated', label: 'Fully Integrated', icon: '🚌' },
    { key: 'alcove', label: 'Alcove', icon: '🏠' },
  ]

  return (
    <Sidebar>
      <SidebarTitle>Filters</SidebarTitle>
      
      <FilterGroup>
        <FilterLabel htmlFor="location">Location</FilterLabel>
        <Input
          id="location"
          type="text"
          placeholder="City"
          value={location}
          onChange={handleLocationChange}
        />
      </FilterGroup>

      <FilterGroup>
        <FilterLabel>Filters</FilterLabel>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#101828', marginBottom: '16px' }}>
          Vehicle equipment
        </h4>
        <CheckboxGrid>
          {vehicleEquipment.map((item) => (
            <CheckboxItem
              key={item.key}
              $checked={
                item.key === 'transmission' 
                  ? features.transmission === 'automatic'
                  : features[item.key]
              }
              onClick={() => handleFeatureToggle(item.key)}
            >
              <Checkbox type="checkbox" />
              <span>{item.icon}</span>
              <CheckboxText
                $checked={
                  item.key === 'transmission' 
                    ? features.transmission === 'automatic'
                    : features[item.key]
                }
              >
                {item.label}
              </CheckboxText>
            </CheckboxItem>
          ))}
        </CheckboxGrid>
      </FilterGroup>

      <FilterGroup>
        <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#101828', marginBottom: '16px' }}>
          Vehicle type
        </h4>
        <RadioGroup>
          {vehicleTypes.map((type) => (
            <RadioItem
              key={type.key}
              $checked={form === type.key}
              onClick={() => handleFormChange(type.key)}
            >
              <RadioInput type="radio" />
              <span style={{ fontSize: '24px' }}>{type.icon}</span>
              <RadioText $checked={form === type.key}>
                {type.label}
              </RadioText>
            </RadioItem>
          ))}
        </RadioGroup>
      </FilterGroup>

      <ButtonGroup>
        <SearchButton onClick={onSearch}>
          Search
        </SearchButton>
        <ClearButton onClick={handleClearFilters}>
          Clear Filters
        </ClearButton>
      </ButtonGroup>
    </Sidebar>
  )
}

export default FilterSidebar
