import { Routes, Route } from 'react-router-dom'
import Characters from './pages/Characters'
import CharacterDetails from './pages/CharacterDetails'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Characters />} />
      <Route path="/characters/:id" element={<CharacterDetails />} />
    </Routes>
  )
}
