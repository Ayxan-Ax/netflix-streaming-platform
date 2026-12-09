export const runtime = "edge";

const catalog: Record<string, {region: string, title: string[]}> = {
    AZ : { region: "AZ", title: ["The Marvelous Mrs. Maisel", "The Crown", "Stranger Things"] },
    US : { region: "US", title: ["The Umbrella Academy", "Money Heist", "The Witcher"] },
    GB : { region: "GB", title: ["Dark", "Babylon Berlin", "Dogs of Berlin"] },
    DEFAULT : { region: "DEFAULT", title: ["The Queen's Gambit", "Bridgerton", "Lupin"] }
}

const start = performance.now()

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const header = req.headers.get('x-vercel-ip-country')
    const override = process.env.NODE_ENV === 'development' ? url.searchParams.get('country') : null
    const country = (override ?? header ?? '').toUpperCase()
    const city = req.headers.get('x-vercel-ip-city') ?? 'unknown'

    const data = catalog[country] ?? catalog.DEFAULT

    return Response.json(
      { country: country || 'unknown', city, ...data },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
          'Vary': 'x-vercel-ip-country',
        },
      }
    )
  } catch (err) {
    console.error('[content] failed', err)
    return Response.json(
      { error: 'Content unavailable', ...catalog.DEFAULT },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}