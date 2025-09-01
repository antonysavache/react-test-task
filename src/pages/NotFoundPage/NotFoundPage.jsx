import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const NotFoundContainer = styled.div`
  min-height: calc(100vh - 72px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
`

const ErrorCode = styled.h1`
  font-size: 120px;
  font-weight: 700;
  color: #e44848;
  margin-bottom: 24px;
  line-height: 1;
`

const ErrorMessage = styled.h2`
  font-size: 32px;
  font-weight: 600;
  color: #101828;
  margin-bottom: 16px;
`

const ErrorDescription = styled.p`
  font-size: 18px;
  color: #475467;
  margin-bottom: 40px;
  max-width: 600px;
  line-height: 1.5;
`

const HomeButton = styled(Link)`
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
`

const NotFoundPage = () => {
  return (
    <NotFoundContainer>
      <ErrorCode>404</ErrorCode>
      <ErrorMessage>Page Not Found</ErrorMessage>
      <ErrorDescription>
        Sorry, the page you are looking for doesn't exist. 
        It might have been moved, deleted, or you entered the wrong URL.
      </ErrorDescription>
      <HomeButton to="/">
        Go Back Home
      </HomeButton>
    </NotFoundContainer>
  )
}

export default NotFoundPage
