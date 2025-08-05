
import { Routes, Route } from 'react-router-dom'
import './App.css'

import HomePage from './pages/Home'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NavBar from './components/NavBar'
import NewsPage from './pages/NewsPage'
import DonatePage from './pages/DonatePage'
import EventsPage from './pages/EventsPage'

function App() {
  return (
    <>
      <NavBar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path='/donate' element={<DonatePage/>}/>
        <Route path="/news" element={<NewsPage/>} />
        <Route path='/events' element={<EventsPage/>} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  )
}

export default App
