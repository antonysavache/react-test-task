import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'

import { fetchCamperById, clearCurrentCamper } from '../../redux/slices/campersSlice'
import { toggleFavorite } from '../../redux/slices/favoritesSlice'
import Loader from '../../components/Loader/Loader'

const DetailsContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 48px 64px;
`

const CamperHeader = styled.div`
  margin-bottom: 28px;
`

const CamperName = styled.h1`
  font-size: 32px;
  font-weight: 600;
  color: #101828;
  margin-bottom: 8px;
`

const HeaderInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
`

const Rating = styled.span`
  font-size: 16px;
  color: #101828;
  text-decoration: underline;
`

const Location = styled.span`
  font-size: 16px;
  color: #475467;
`

const Price = styled.div`
  font-size: 32px;
  font-weight: 600;
  color: #101828;
  margin-bottom: 28px;
`

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(292px, 1fr));
  gap: 16px;
  margin-bottom: 44px;
`

const GalleryImage = styled.img`
  width: 100%;
  height: 312px;
  object-fit: cover;
  border-radius: 10px;
`

const Description = styled.p`
  font-size: 16px;
  color: #475467;
  line-height: 1.5;
  margin-bottom: 44px;
`

const TabsContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #dadde1;
  margin-bottom: 44px;
`

const TabButton = styled.button`
  background: none;
  border: none;
  border-bottom: 2px solid ${props => props.$active ? '#e44848' : 'transparent'};
  color: ${props => props.$active ? '#e44848' : '#6c717b'};
  font-size: 20px;
  font-weight: 600;
  padding: 0 0 24px 0;
  margin-right: 40px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    color: #e44848;
  }
`

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 631px 1fr;
  gap: 40px;
`

const TabContent = styled.div``

const BookingSection = styled.div`
  background-color: #f7f7f7;
  border: 1px solid #dadde1;
  border-radius: 10px;
  padding: 44px 57px;
`

const BookingTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #101828;
  margin-bottom: 8px;
`

const BookingSubtitle = styled.p`
  font-size: 16px;
  color: #475467;
  margin-bottom: 24px;
`

const FormGroup = styled.div`
  margin-bottom: 24px;
`

const Input = styled.input`
  width: 100%;
  padding: 18px;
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

const Textarea = styled.textarea`
  width: 100%;
  min-height: 114px;
  padding: 18px;
  border: 1px solid #dadde1;
  border-radius: 12px;
  font-size: 16px;
  color: #101828;
  resize: vertical;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: #e44848;
  }
  
  &::placeholder {
    color: #9ca3af;
  }
`

const SendButton = styled.button`
  background-color: #e44848;
  color: white;
  border: none;
  padding: 16px 40px;
  border-radius: 200px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #d63031;
  }
`

const ErrorMessage = styled.div`
  background-color: #fef2f2;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  text-align: center;
`

const CamperDetailsPage = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { currentCamper, loading, error } = useSelector(state => state.campers)
  const favorites = useSelector(state => state.favorites.items)
  const [activeTab, setActiveTab] = useState('features')

  useEffect(() => {
    dispatch(fetchCamperById(id))
    
    return () => {
      dispatch(clearCurrentCamper())
    }
  }, [dispatch, id])

  if (loading) return <Loader text="Loading camper details..." />
  
  if (error) {
    return (
      <DetailsContainer>
        <ErrorMessage>
          Error loading camper details: {error}
        </ErrorMessage>
      </DetailsContainer>
    )
  }

  if (!currentCamper) return null

  const formatPrice = (price) => {
    return `€${price.toFixed(2).replace('.', ',')}`
  }

  const averageRating = currentCamper.reviews 
    ? (currentCamper.reviews.reduce((sum, review) => sum + review.reviewer_rating, 0) / currentCamper.reviews.length).toFixed(1) 
    : 0
  const reviewCount = currentCamper.reviews ? currentCamper.reviews.length : 0

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send booking data to API
    alert('Booking successful!')
  }

  return (
    <DetailsContainer>
      <CamperHeader>
        <CamperName>{currentCamper.name}</CamperName>
        <HeaderInfo>
          <Rating>⭐ {averageRating}({reviewCount} Reviews)</Rating>
          <Location>📍 {currentCamper.location}</Location>
        </HeaderInfo>
        <Price>{formatPrice(currentCamper.price)}</Price>
      </CamperHeader>

      <Gallery>
        {currentCamper.gallery?.slice(0, 3).map((image, index) => (
          <GalleryImage 
            key={index} 
            src={image.thumb || image.original} 
            alt={`${currentCamper.name} - ${index + 1}`}
          />
        ))}
      </Gallery>

      <Description>{currentCamper.description}</Description>

      <TabsContainer>
        <TabButton 
          $active={activeTab === 'features'}
          onClick={() => setActiveTab('features')}
        >
          Features
        </TabButton>
        <TabButton 
          $active={activeTab === 'reviews'}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </TabButton>
      </TabsContainer>

      <ContentGrid>
        <TabContent>
          {activeTab === 'features' && (
            <div>
              <h4>Vehicle details</h4>
              <ul>
                <li>Form: {currentCamper.form}</li>
                <li>Length: {currentCamper.length}</li>
                <li>Width: {currentCamper.width}</li>
                <li>Height: {currentCamper.height}</li>
                <li>Tank: {currentCamper.tank}</li>
                <li>Consumption: {currentCamper.consumption}</li>
              </ul>
              
              <h4>Vehicle equipment</h4>
              <ul>
                {currentCamper.transmission && <li>Transmission: {currentCamper.transmission}</li>}
                {currentCamper.engine && <li>Engine: {currentCamper.engine}</li>}
                {currentCamper.AC && <li>AC: Available</li>}
                {currentCamper.bathroom && <li>Bathroom: Available</li>}
                {currentCamper.kitchen && <li>Kitchen: Available</li>}
                {currentCamper.TV && <li>TV: Available</li>}
                {currentCamper.radio && <li>Radio: Available</li>}
                {currentCamper.refrigerator && <li>Refrigerator: Available</li>}
                {currentCamper.microwave && <li>Microwave: Available</li>}
                {currentCamper.gas && <li>Gas: Available</li>}
                {currentCamper.water && <li>Water: Available</li>}
              </ul>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <div>
              {currentCamper.reviews?.map((review, index) => (
                <div key={index} style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <strong>{review.reviewer_name}</strong>
                    <span>{'⭐'.repeat(review.reviewer_rating)}</span>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </TabContent>

        <BookingSection>
          <BookingTitle>Book your campervan now</BookingTitle>
          <BookingSubtitle>Stay connected! We are always ready to help you.</BookingSubtitle>
          
          <form onSubmit={handleBookingSubmit}>
            <FormGroup>
              <Input type="text" placeholder="Name*" required />
            </FormGroup>
            <FormGroup>
              <Input type="email" placeholder="Email*" required />
            </FormGroup>
            <FormGroup>
              <Input type="date" placeholder="Booking date*" required />
            </FormGroup>
            <FormGroup>
              <Textarea placeholder="Comment" />
            </FormGroup>
            <SendButton type="submit">Send</SendButton>
          </form>
        </BookingSection>
      </ContentGrid>
    </DetailsContainer>
  )
}

export default CamperDetailsPage
