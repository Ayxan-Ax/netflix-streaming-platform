export const runtime = 'edge'

type Metric = { name: string; value: number; rating?: string; path?: string }
const store: Metric[] = []

export async function POST(req: Request) {
  try {
    const m = (await req.json()) as Metric
    store.push(m)
    if (store.length > 100) store.shift()
    console.log('[metric]', m.name, Math.round(m.value), m.rating ?? '')
    return new Response(null, { status: 204 })
  } catch {
    return new Response(null, { status: 400 })
  }
}

export async function GET() {
  const summary: Record<string, { count: number; avg: number }> = {}
  for (const m of store) {
    const s = (summary[m.name] ??= { count: 0, avg: 0 })
    s.avg = (s.avg * s.count + m.value) / (s.count + 1)
    s.count++
  }
  return Response.json(summary, { headers: { 'Cache-Control': 'no-store' } })
}