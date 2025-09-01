import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'

import { toggleFavorite } from '../../redux/slices/favoritesSlice'

const Card = styled.div`
  background-color: white;
  border: 1px solid #dadde1;
  border-radius: 20px;
  padding: 24px;
  transition: box-shadow 0.2s ease;
  
  &:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }
`

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`

const TitleSection = styled.div`
  flex: 1;
`

const CamperName = styled.h3`
  font-size: 24px;
  font-weight: 600;
  color: #101828;
  margin-bottom: 8px;
`

const PriceAndRating = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`

const Price = styled.span`
  font-size: 24px;
  font-weight: 600;
  color: #101828;
`

const RatingSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

const Rating = styled.span`
  font-size: 16px;
  font-weight: 400;
  color: #101828;
  text-decoration: underline;
  cursor: pointer;
`

const Location = styled.span`
  font-size: 16px;
  color: #475467;
  margin-left: 16px;
`

const FavoriteButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: ${props => props.$isFavorite ? '#e44848' : '#dadde1'};
  font-size: 24px;
  transition: color 0.2s ease;
  
  &:hover {
    color: #e44848;
  }
`

const CardContent = styled.div`
  display: grid;
  grid-template-columns: 292px 1fr;
  gap: 24px;
  margin-bottom: 24px;
`

const ImageContainer = styled.div`
  border-radius: 10px;
  overflow: hidden;
  height: 200px;
`

const CamperImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
`

const Description = styled.p`
  font-size: 16px;
  color: #475467;
  line-height: 1.5;
  margin-bottom: 24px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

const Features = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
`

const FeatureTag = styled.span`
  background-color: #f2f4f7;
  color: #475467;
  font-size: 14px;
  font-weight: 500;
  padding: 12px 18px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  gap: 8px;
`

const ShowMoreButton = styled(Link)`
  display: inline-block;
  background-color: #e44848;
  color: white;
  font-size: 16px;
  font-weight: 500;
  padding: 16px 40px;
  border-radius: 200px;
  text-decoration: none;
  text-align: center;
  transition: all 0.2s ease;
  align-self: flex-start;
  
  &:hover {
    background-color: #d63031;
  }
`

const CamperCard = ({ camper }) => {
  const dispatch = useDispatch()
  const favorites = useSelector(state => state.favorites.items)
  const isFavorite = favorites.includes(camper.id)

  const handleToggleFavorite = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(toggleFavorite(camper.id))
  }

  const formatPrice = (price) => {
    return `€${price.toFixed(2).replace('.', ',')}`
  }

  const getFeatureIcon = (feature) => {
    const icons = {
      AC: '❄️',
      transmission: '⚙️',
      kitchen: '🍳',
      TV: '📺',
      bathroom: '🚿',
      refrigerator: '🧊',
      microwave: '📻',
      gas: '⛽',
      water: '💧',
      radio: '📻',
    }
    return icons[feature] || '✓'
  }

  const getAvailableFeatures = () => {
    const features = []
    
    if (camper.AC) features.push({ key: 'AC', label: 'AC' })
    if (camper.transmission === 'automatic') features.push({ key: 'transmission', label: 'Automatic' })
    if (camper.kitchen) features.push({ key: 'kitchen', label: 'Kitchen' })
    if (camper.TV) features.push({ key: 'TV', label: 'TV' })
    if (camper.bathroom) features.push({ key: 'bathroom', label: 'Bathroom' })
    if (camper.refrigerator) features.push({ key: 'refrigerator', label: 'Refrigerator' })
    if (camper.microwave) features.push({ key: 'microwave', label: 'Microwave' })
    if (camper.gas) features.push({ key: 'gas', label: 'Gas' })
    if (camper.water) features.push({ key: 'water', label: 'Water' })
    if (camper.radio) features.push({ key: 'radio', label: 'Radio' })
    
    return features
  }

  const availableFeatures = getAvailableFeatures()
  const averageRating = camper.reviews ? (camper.reviews.reduce((sum, review) => sum + review.reviewer_rating, 0) / camper.reviews.length).toFixed(1) : 0
  const reviewCount = camper.reviews ? camper.reviews.length : 0

  return (
    <Card>
      <CardHeader>
        <TitleSection>
          <CamperName>{camper.name}</CamperName>
          <PriceAndRating>
            <Price>{formatPrice(camper.price)}</Price>
            <RatingSection>
              <Rating>
                ⭐ {averageRating}({reviewCount} Reviews)
              </Rating>
              <Location>📍 {camper.location}</Location>
            </RatingSection>
          </PriceAndRating>
        </TitleSection>
        <FavoriteButton
          $isFavorite={isFavorite}
          onClick={handleToggleFavorite}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          ❤️
        </FavoriteButton>
      </CardHeader>
      
      <CardContent>
        <ImageContainer>
          <CamperImage
            src={camper.gallery?.[0]?.thumb || camper.gallery?.[0]?.original || '/placeholder-camper.jpg'}
            alt={camper.name}
          />
        </ImageContainer>
        
        <InfoSection>
          <Description>{camper.description}</Description>
          
          <Features>
            {availableFeatures.slice(0, 5).map((feature) => (
              <FeatureTag key={feature.key}>
                <span>{getFeatureIcon(feature.key)}</span>
                {feature.label}
              </FeatureTag>
            ))}
            {availableFeatures.length > 5 && (
              <FeatureTag>
                +{availableFeatures.length - 5} more
              </FeatureTag>
            )}
          </Features>
          
          <ShowMoreButton 
            to={`/catalog/${camper.id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Show more
          </ShowMoreButton>
        </InfoSection>
      </CardContent>
    </Card>
  )
}

export default CamperCard
