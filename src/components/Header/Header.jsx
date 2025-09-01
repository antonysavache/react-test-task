import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled from 'styled-components'

const HeaderContainer = styled.header`
  background-color: #fff;
  border-bottom: 1px solid #dadde1;
  position: sticky;
  top: 0;
  z-index: 100;
`

const HeaderContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 72px;
`

const Logo = styled(Link)`
  font-size: 24px;
  font-weight: 700;
  color: #101828;
  text-decoration: none;
  display: flex;
  align-items: center;
  
  &:hover {
    color: #e44848;
  }
`

const Navigation = styled.nav`
  display: flex;
  gap: 32px;
`

const NavLink = styled(Link)`
  font-size: 16px;
  font-weight: 500;
  color: ${props => props.$isActive ? '#e44848' : '#101828'};
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
  
  &:hover {
    color: #e44848;
    background-color: #f9f9f9;
  }
`

const Header = () => {
  const location = useLocation()
  
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">
          TravelTrucks
        </Logo>
        <Navigation>
          <NavLink 
            to="/" 
            $isActive={location.pathname === '/'}
          >
            Home
          </NavLink>
          <NavLink 
            to="/catalog" 
            $isActive={location.pathname.startsWith('/catalog')}
          >
            Catalog
          </NavLink>
        </Navigation>
      </HeaderContent>
    </HeaderContainer>
  )
}

export default Header
