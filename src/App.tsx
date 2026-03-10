import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { OrganizationsPage } from './pages/OrganizationsPage'

function App() {

  return (
     <BrowserRouter>
      <Routes>
        <Route path='/home' element={<HomePage />}>
          <Route index  element={<OrganizationsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>

  )
}

export default App
