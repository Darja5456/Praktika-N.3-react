
import './App.css'
import CharacterList from './components/CHARACTER-LIST/Character-list'
// import CharacterCard from './components/CharacterCard/CharacterCard'
import Header from './components/Header/Header'
import data from './data/characters'
import { useState } from 'react'
function App() {
  // const [characters, setCharacters]=useState(data)
  
  
  return (
    <>
    <div className="catalog">
      <Header title="Character Catalog" />
    </div>
    <CharacterList/>
    </>
  )
}

export default App;