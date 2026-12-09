import { Suspense } from 'react'
import Trending from './trending'
import Recommendations from './recommendations'
import Skeleton from './skeleton'
import PlayerLoader from '../components/PlayerLoader'

export const dynamic = 'force-dynamic'

export default function Dashboard() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 bg-netflix-black p-6 text-white">
      <h1 className="text-3xl font-bold text-netflix-red">Dashboard</h1>

      <Suspense fallback={<Skeleton title="Trending Now" />}>
        <Trending />
      </Suspense>

      <Suspense fallback={<Skeleton title="Recommended For You" />}>
        <Recommendations />
      </Suspense>

      <PlayerLoader />
    </main>
  )
}