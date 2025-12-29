function HiddenCards({ hiddenCards, restoreCards, restoreSingleCard }) {
    return (
        <div className="mt-6">
            <h3 className="text-xl font-semibold mb-4 text-center">
                Hidden Cards
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {hiddenCards.map(c => (
                    <div
                        key={c.id}
                        className="bg-white rounded-xl shadow-md p-4 relative"
                    >
                        <button
                            onClick={() => restoreSingleCard(c.id)}
                            className="absolute top-2 right-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full"
                        >
                            i
                        </button>

                        <h4 className="font-semibold text-lg mb-1">
                            Name: {c.name}
                        </h4>

                        <p className="text-gray-600 text-sm">
                            Age: {c.age}
                        </p>

                        <p className="text-gray-600 text-sm">
                            Role: {c.role}
                        </p>
                    </div>
                ))}
            </div>

            <div className="text-center mt-4">
                <button
                    className="bg-purple-500 text-white px-4 py-2 rounded"
                    onClick={restoreCards}
                >
                    Show All
                </button>
            </div>
        </div>
    )
}

export default HiddenCards
