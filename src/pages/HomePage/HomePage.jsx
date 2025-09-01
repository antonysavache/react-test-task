import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const HeroSection = styled.section`
  min-height: calc(100vh - 72px);
  background: linear-gradient(
    rgba(0, 0, 0, 0.5),
    rgba(0, 0, 0, 0.5)
  ), url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`

const HeroContent = styled.div`
  text-align: center;
  max-width: 800px;
  padding: 0 20px;
  color: white;
`

const HeroTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 24px;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 36px;
  }
`

const HeroSubtitle = styled.p`
  font-size: 20px;
  font-weight: 400;
  margin-bottom: 40px;
  line-height: 1.5;
  opacity: 0.9;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`

const CTAButton = styled(Link)`
  display: inline-block;
  background-color: #e44848;
  color: white;
  font-size: 16px;
  font-weight: 500;
  padding: 16px 32px;
  border-radius: 200px;
  text-decoration: none;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #d63031;
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(228, 72, 72, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
`

const FeaturesSection = styled.section`
  padding: 80px 0;
  background-color: white;
`

const FeaturesContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const FeaturesTitle = styled.h2`
  font-size: 36px;
  font-weight: 600;
  text-align: center;
  margin-bottom: 48px;
  color: #101828;
`

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
`

const FeatureCard = styled.div`
  text-align: center;
  padding: 32px 24px;
  border-radius: 12px;
  background-color: #f9f9f9;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateY(-4px);
  }
`

const FeatureIcon = styled.div`
  width: 64px;
  height: 64px;
  margin: 0 auto 24px;
  background-color: #e44848;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
`

const FeatureTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #101828;
`

const FeatureDescription = styled.p`
  font-size: 16px;
  color: #475467;
  line-height: 1.5;
`

const HomePage = () => {
  const features = [
    {
      icon: '🚐',
      title: 'Wide Selection',
      description: 'Choose from hundreds of well-maintained campers and RVs for your perfect adventure.'
    },
    {
      icon: '💰',
      title: 'Best Prices',
      description: 'Competitive rates with no hidden fees. Get the best value for your camping experience.'
    },
    {
      icon: '🛡️',
      title: 'Fully Insured',
      description: 'All our vehicles are fully insured and regularly inspected for your safety and peace of mind.'
    }
  ]

  return (
    <>
      <HeroSection>
        <HeroContent>
          <HeroTitle>
            Campers of your dreams
          </HeroTitle>
          <HeroSubtitle>
            You can find everything you want in our catalog
          </HeroSubtitle>
          <CTAButton to="/catalog">
            View Now
          </CTAButton>
        </HeroContent>
      </HeroSection>
      
      <FeaturesSection>
        <FeaturesContainer>
          <FeaturesTitle>
            Why Choose TravelTrucks?
          </FeaturesTitle>
          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard key={index}>
                <FeatureIcon>
                  {feature.icon}
                </FeatureIcon>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </FeaturesContainer>
      </FeaturesSection>
    </>
  )
}

export default HomePage
