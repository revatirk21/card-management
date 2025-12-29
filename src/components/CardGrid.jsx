import Card from './Card'

function CardGrid({ cards, hideCard }) {
  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {cards
        .filter(card => card.visible)
        .map(card => (
          <Card
            key={card.id}
            card={card}
            hideCard={hideCard}
          />
        ))}
    </div>
  )
}

export default CardGrid
