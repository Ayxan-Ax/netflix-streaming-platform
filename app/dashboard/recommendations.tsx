import { getRecommendedMovies } from '../lib/data'

export default async function Recommendations() {
  const movies = await getRecommendedMovies()
  return (
    <section className="py-6">
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#E50914]">
        Recommended For You
      </h2>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {movies.map((title) => (
          <li
            key={title}
            className="cursor-pointer rounded-lg border border-zinc-700/50 bg-zinc-800 p-4 font-medium text-white shadow-lg shadow-zinc-900/50 transition-all duration-[300ms] hover:border-red-700 hover:bg-red-900"
          >
            {title}
          </li>
        ))}
      </ul>
    </section>
  )
}