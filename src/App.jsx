import { useState } from 'react'
import Form from './components/Form'
import CardGrid from './components/CardGrid'
import HiddenCards from './components/HiddenCards'

function App() {
  const [cards, setCards] = useState([])
  const [showHidden, setShowHidden] = useState(false)

  const addCard = (card) => {
    setCards([...cards, card])
  }

  const hideCard = (id) => {
    setCards(
      cards.map(card =>
        card.id === id ? { ...card, visible: false } : card
      )
    )
  }

  const restoreCards = () => {
    setCards(cards.map(card => ({ ...card, visible: true })))
    setShowHidden(false)
  }

  const restoreSingleCard = (id) => {
    setCards(
      cards.map(card =>
        card.id === id ? { ...card, visible: true } : card
      )
    )
  }

  const hiddenCards = cards.filter(card => !card.visible)

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Card Management
      </h2>

      <Form addCard={addCard} />

      <div className="text-center my-4">
        <button
          onClick={() => setShowHidden(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Show Hidden Cards
        </button>
      </div>

      <CardGrid cards={cards} hideCard={hideCard} />

      {showHidden && (
        <HiddenCards
          hiddenCards={hiddenCards}
          restoreCards={restoreCards}
          restoreSingleCard={restoreSingleCard}
        />
      )}

    </div>
  )
}

export default App
