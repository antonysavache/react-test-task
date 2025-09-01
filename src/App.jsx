import React from 'react'
import { Routes, Route } from 'react-router-dom'
import styled from 'styled-components'

import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import CatalogPage from './pages/CatalogPage/CatalogPage'
import CamperDetailsPage from './pages/CamperDetailsPage/CamperDetailsPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const MainContent = styled.main`
  flex: 1;
`

function App() {
  return (
    <AppContainer>
      <Header />
      <MainContent>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:id" element={<CamperDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainContent>
    </AppContainer>
  )
}

export default App
