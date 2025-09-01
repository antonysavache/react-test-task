import React from 'react'
import styled from 'styled-components'

const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 0;
`

const LoaderSpinner = styled.div`
  border: 4px solid #f3f3f3;
  border-top: 4px solid #e44848;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`

const LoaderText = styled.p`
  margin-left: 16px;
  font-size: 16px;
  color: #475467;
`

const Loader = ({ text = 'Loading...' }) => {
  return (
    <LoaderContainer>
      <LoaderSpinner />
      <LoaderText>{text}</LoaderText>
    </LoaderContainer>
  )
}

export default Loader
