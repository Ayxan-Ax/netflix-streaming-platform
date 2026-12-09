'use client'
import dynamic from 'next/dynamic'

const Player = dynamic(() => import('./Player'), {
  ssr: false,
  loading: () => <div className="h-48 animate-pulse rounded bg-zinc-800" />,
})

export default function PlayerLoader() {
  return <Player />
}