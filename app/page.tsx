import Link from 'next/link'

export default function Home() {
  return (
    <main className="w-full h-full p-6 mx-auto max-w-4xl space-y-8 bg-netflix-black text-white">
      <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix Logo" className="w-48 h-auto" />
      <h1 className="text-3xl text-netflix-red ">Netflix Streaming</h1>
      <p className="text-lg">Stream your favorite movies and shows with Netflix Streaming.</p>
      <p className="text-lg">Welcome to Netflix Streaming! <Link href="/dashboard" className="underline text-netflix-red">Go to dashboard</Link> and enjoy all type of shows and content</p>
    </main>
  )
}