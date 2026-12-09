'use client'
import { useEffect, useState } from 'react'

type Status = 'connecting' | 'live' | 'retrying'

export default function LiveViewers() {
  const [count, setCount] = useState<number | null>(null)
  const [notes, setNotes] = useState<string[]>([])
  const [status, setStatus] = useState<Status>('connecting')

  useEffect(() => {
    let es: EventSource | null = null
    let timer: ReturnType<typeof setTimeout>
    let delay = 1000
    let closed = false

    const connect = () => {
      es = new EventSource('/api/events')

      es.onopen = () => {
        setStatus('live')
        delay = 1000
      }
      es.addEventListener('viewers', (e) => setCount(JSON.parse(e.data).count))
      es.addEventListener('notification', (e) =>
        setNotes((prev) => [JSON.parse(e.data).message, ...prev].slice(0, 5))
      )
      es.onerror = () => {
        es?.close()
        if (closed) return
        setStatus('retrying')
        timer = setTimeout(connect, delay)
        delay = Math.min(delay * 2, 15000)
      }
    }

    connect()
    return () => {
      closed = true
      clearTimeout(timer)
      es?.close()
    }
  }, [])

  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold text-netflix-red">Live</h2>
      <p className="mb-2 text-sm text-zinc-400">Status: {status}</p>
      <p className="mb-3 text-xl">Watching now: {count ?? '...'}</p>
      <ul className="space-y-1">
        {notes.map((n, i) => (
          <li key={i} className="rounded bg-zinc-800 p-2 text-sm">{n}</li>
        ))}
      </ul>
    </section>
  )
}