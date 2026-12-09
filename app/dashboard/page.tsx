import { Suspense } from 'react'
import Trending from './trending'
import Recommendations from './recommendations'
import Skeleton from './skeleton'
import PlayerLoader from '../components/PlayerLoader'
import LiveViewers from '../components/LiveViewers'
import Vitals from '../components/Vitals'
import Link from 'next/link'

export default function Dashboard() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 bg-netflix-black p-6 text-white">
      <h1 className="text-3xl font-bold text-netflix-red rounded bg-zinc-800 p-4 shadow-lg shadow-zinc-900/50">Dashboard</h1>
      <h2 className="text-2xl font-semibold">Click <Link className="text-netflix-red underline" href="/">here</Link> to come back home</h2>
        <LiveViewers />
        <Vitals />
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