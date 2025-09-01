import React from 'react'
import styled from 'styled-components'

const Button = styled.button`
  align-self: center;
  background-color: transparent;
  color: #101828;
  border: 2px solid #dadde1;
  font-size: 16px;
  font-weight: 500;
  padding: 16px 32px;
  border-radius: 200px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    border-color: #e44848;
    color: #e44848;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const LoadingSpinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`

const LoadMoreButton = ({ onClick, loading = false, disabled = false }) => {
  return (
    <Button onClick={onClick} disabled={disabled || loading}>
      {loading && <LoadingSpinner />}
      {loading ? 'Loading...' : 'Load more'}
    </Button>
  )
}

export default LoadMoreButton
