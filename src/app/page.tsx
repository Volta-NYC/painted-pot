export default function HomePage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold">
        The Painted Pot
      </h1>

      <p className="text-lg text-gray-600">
        Paint Your Own Pottery Studio
      </p>

      <div className="flex gap-4">
        <button className="px-6 py-3 bg-black text-white rounded-md">
          Kids Classes & Camps
        </button>
        <button className="px-6 py-3 bg-black text-white rounded-md">
          Private lessons
        </button>
        <button className="px-6 py-3 bg-black text-white rounded-md">
          Walk-In Pottery & More
        </button>
        <button className="px-6 py-3 bg-black text-white rounded-md">
          Events
        </button>
        <button className="px-6 py-3 bg-black text-white rounded-md">
          Parties
        </button>
        <button className="px-6 py-3 bg-black text-white rounded-md">
          Gallery
        </button>
        <button className="px-6 py-3 bg-black text-white rounded-md">
          My Account
        </button>
      </div>
    </div>
  )
}
