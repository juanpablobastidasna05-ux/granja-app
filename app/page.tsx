export default function Home() {
  return (
    <main className="min-h-screen bg-green-100 flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-green-800">
        Granja App 🚜
      </h1>

      <p className="mt-4 text-xl text-gray-700">
        Productos frescos directo del productor
      </p>

      <button className="mt-6 bg-green-700 text-white px-6 py-3 rounded-xl hover:bg-green-800">
        Ver productos
      </button>
    </main>
  );
}