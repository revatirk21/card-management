import { useState } from 'react'

function Form({ addCard }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [role, setRole] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !age || !role) return

    addCard({
      id: Date.now(),
      name,
      age,
      role,
      visible: true
    })

    setName('')
    setAge('')
    setRole('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow max-w-md mx-auto mb-6"
    >
      <input
        className="w-full border p-2 mb-3 rounded"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full border p-2 mb-3 rounded"
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        className="w-full border p-2 mb-3 rounded"
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        Add Card
      </button>
    </form>
  )
}

export default Form
