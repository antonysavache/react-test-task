import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'

import { fetchCampers, clearCampers } from '../../redux/slices/campersSlice'
import FilterSidebar from '../../components/FilterSidebar/FilterSidebar'
import CamperCard from '../../components/CamperCard/CamperCard'
import LoadMoreButton from '../../components/LoadMoreButton/LoadMoreButton'
import Loader from '../../components/Loader/Loader'

const CatalogContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 48px 64px;
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 64px;
  min-height: calc(100vh - 72px);
`

const CatalogContent = styled.div`
  display: flex;
  flex-direction: column;
`

const CampersGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-bottom: 50px;
`

const NoResults = styled.div`
  text-align: center;
  padding: 64px 0;
  color: #475467;
  font-size: 18px;
`

const ErrorMessage = styled.div`
  background-color: #fef2f2;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  text-align: center;
`

const CatalogPage = () => {
  const dispatch = useDispatch()
  const { items, loading, error, currentPage, hasMore } = useSelector(state => state.campers)
  const filters = useSelector(state => state.filters)

  useEffect(() => {
    // Load initial campers
    dispatch(fetchCampers({ page: 1 }))
    
    return () => {
      dispatch(clearCampers())
    }
  }, [dispatch])

  const handleLoadMore = () => {
    const nextPage = currentPage + 1
    dispatch(fetchCampers({ 
      page: nextPage, 
      filters: {
        location: filters.location,
        form: filters.form,
        ...filters.features,
      }
    }))
  }

  const handleSearch = () => {
    dispatch(clearCampers())
    dispatch(fetchCampers({ 
      page: 1,
      filters: {
        location: filters.location,
        form: filters.form,
        ...filters.features,
      }
    }))
  }

  return (
    <CatalogContainer>
      <FilterSidebar onSearch={handleSearch} />
      <CatalogContent>
        {error && (
          <ErrorMessage>
            Error loading campers: {error}
          </ErrorMessage>
        )}
        
        {!loading && !error && items.length === 0 && (
          <NoResults>
            No campers found matching your criteria. Try adjusting your filters.
          </NoResults>
        )}
        
        <CampersGrid>
          {items.map((camper) => (
            <CamperCard key={camper.id} camper={camper} />
          ))}
        </CampersGrid>
        
        {loading && currentPage === 1 && <Loader />}
        
        {!loading && hasMore && items.length > 0 && (
          <LoadMoreButton onClick={handleLoadMore} loading={loading && currentPage > 1} />
        )}
      </CatalogContent>
    </CatalogContainer>
  )
}

export default CatalogPage
