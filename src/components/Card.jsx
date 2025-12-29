function Card({ card, hideCard }) {
    return (
        <div className="bg-white rounded-xl shadow-md p-4 relative hover:shadow-lg transition">

            <button
                onClick={() => hideCard(card.id)}
                className="absolute top-2 right-2 text-xs bg-red-500 text-white px-2 py-1 rounded-full"
            >
                i
            </button>

            <h3 className="text-lg font-semibold mb-1 text-gray-800">
                Name : {card.name}
            </h3>

            <p className="text-gray-600 text-sm">
                Age : {card.age}
            </p>

            <p className="text-gray-600 text-sm">
                Role : {card.role}
            </p>
        </div>
    )
}

export default Card
