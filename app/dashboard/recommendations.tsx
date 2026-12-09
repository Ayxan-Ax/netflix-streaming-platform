import { getRecommendedMovies } from '../lib/data'

export default async function Recommendations() {
  const movies = await getRecommendedMovies()
  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold text-netflix-red">Recommended For You</h2>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {movies.map((title) => (
          <li key={title} className="rounded bg-zinc-800 p-4 shadow-lg">{title}</li>
        ))}
      </ul>
    </section>
  )
}