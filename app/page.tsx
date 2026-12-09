import Link from 'next/link'

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-3xl text-netflix-red">Netflix Streaming</h1>
      <Link href="/dashboard" className="underline">Go to dashboard</Link>
    </main>
  )
}