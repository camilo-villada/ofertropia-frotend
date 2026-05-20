import { Route, Routes } from 'react-router-dom'
import { ExplorePage } from './pages/ExplorePage'
import { GangasPage } from './pages/GangasPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ExplorePage />} />
      <Route path="/gangas" element={<GangasPage />} />
    </Routes>
  )
}
