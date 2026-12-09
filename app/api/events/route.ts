export const runtime = 'edge'

const messages = ['New episode available', 'Trending in your region', 'Continue watching']

export async function GET(req: Request) {
  const encoder = new TextEncoder()
  const timers: ReturnType<typeof setInterval>[] = []
  let viewers = 1000

  const stop = () => timers.forEach(clearInterval)

  const stream = new ReadableStream({
    start(controller) {
      const send = (event: string, data: unknown) =>
        controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`))

      controller.enqueue(encoder.encode('retry: 3000\n\n'))
      send('viewers', { count: viewers })

      timers.push(setInterval(() => {
        viewers += Math.floor(Math.random() * 21) - 10
        send('viewers', { count: viewers })
      }, 2000))

      timers.push(setInterval(() => {
        send('notification', { message: messages[Math.floor(Math.random() * messages.length)], at: Date.now() })
      }, 5000))

      req.signal.addEventListener('abort', stop)
    },
    cancel: stop,
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  })
}