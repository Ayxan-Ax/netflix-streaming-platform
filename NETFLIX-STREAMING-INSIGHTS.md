# Netflix Streaming Platform: Insights

My learning journey through edge computing and streaming with Next.js.

## Step 1: Edge computing foundation

**What is edge computing and how does Netflix use it?**
Instead of running code in one central data center, edge computing runs it on many small servers close to users. Netflix applies the same idea to video with its own CDN: popular content is stored on servers inside or near internet providers, so video does not travel from a distant origin.

**Why does distance affect streaming?**
Every request has a round trip, and distance adds latency. For video this means slower start and more buffering.

**Edge Runtime vs traditional server**
The Edge Runtime starts fast and runs near the user, but it only supports Web APIs. There is no `fs`, no native modules, bundle size is limited, and databases need HTTP-based drivers. A Node.js server has full features but runs in a central region.

**How do CDNs help?**
A CDN keeps cached copies of responses at many locations. Users get data from the closest one, and the origin server gets less load.

**What I learned**
Edge is best for light, fast, location-dependent work such as redirects, localization and small APIs, and not for heavy computation or direct database connections. I also learned that Tailwind v4 does not create `tailwind.config.ts` by default, so it had to be added and linked with `@config`.

## Step 2: Location-aware edge functions

**Edge functions vs API routes**
A normal route runs in a central Node.js server. An edge function uses the standard `Request` and `Response` APIs and runs close to the user, so it is faster but more limited.

**Geolocation information**
The hosting platform reads the IP address and adds headers such as `x-vercel-ip-country` and `x-vercel-ip-city`. The code only reads headers, so there is no extra API call and no added latency. These headers do not exist on localhost, so I wrote a fallback and a development-only `?country=` override. Other platforms use different header names, but the mechanism is the same.

**Errors and logging**
I used `try/catch`, `console.error` and a 500 response with fallback content and `no-store`, so a failed response is never cached.

**Limitations**
No Node APIs, limited bundle size, no long-running work, and the standard Prisma client does not work directly.

**Personalization vs performance**
A unique response per user cannot be cached. I personalize per country, not per user, so everyone in a country shares one cached response. `Vary: x-vercel-ip-country` keeps the cache separated by country.

**Testing in different regions**
Locally I change the country with the query parameter. After deployment, a VPN or online edge test tools can be used.

**Limitation to remember**
IP geolocation is not exact (VPNs and mobile networks), so it is fine for personalization, but not for security or legal decisions.

## Step 3: React streaming and progressive loading

**What is Suspense?**
It shows a fallback while a component waits for its data, without blocking the rest of the page.

**Server Components and streaming**
An async Server Component fetches data on the server. The HTML is sent as a stream: content outside a Suspense boundary is sent immediately, and content inside arrives when it is ready.

**Streaming vs traditional loading**
Traditionally the whole page waits for the slowest data. With streaming, a slow block only delays itself, so the first content appears sooner (better TTFB and FCP).

**SEO**
Streamed content is part of the HTML response, so crawlers can read it. One caution: the status code is sent before the stream ends, so a late 404 is hard to return.

**What to stream first**
Important above-the-fold content first (header, trending). Slow, secondary blocks (recommendations) later. I used two separate Suspense boundaries, because with a single one the page would wait 3 seconds for both.

**Loading states**
Skeletons with the same shape as the final content feel better than a spinner, because the layout does not jump.

**Dynamic imports**
The player is loaded with `next/dynamic`, so it becomes a separate chunk instead of being part of the first bundle. `ssr: false` is only allowed in a Client Component, so I used a small client wrapper.

**What I learned**
`loading.tsx` covers a whole route segment, while Suspense gives control over individual blocks. In my test Trending appeared after about 1 second and Recommendations after about 3 seconds, independently.

## Step 4: Real-time communication with SSE

**What is SSE and how is it different from WebSockets?**
SSE is a standard built into HTTP and browsers. The browser opens one connection, and the server keeps it open and sends text events whenever it wants. It is one-way (server to browser). WebSockets are two-way and more complex, so they suit chat or games.

**How SSE works with edge and streaming responses**
The route returns a `ReadableStream` with `Content-Type: text/event-stream`. Each event is text with `event:` and `data:` lines, ending with a blank line.

**Advantages and limitations**
Advantages: simple, plain HTTP, built-in `EventSource`, automatic reconnect support. Limitations: text only, one direction, every open connection uses server resources, and `EventSource` cannot send custom headers (cookies are used for authentication).

**Connection management and recovery**
I close the `EventSource` on error and reconnect with exponential backoff (1 s, 2 s, 4 s, up to 15 s), which resets after a successful connection. I also clear timers on abort and unmount, to avoid leaks.

**Multiple feeds**
One stream carries two named events: `viewers` and `notification`. The client listens to each by name. The names are chosen by me, only the format is fixed.

**SSE vs polling vs WebSockets**
Polling wastes requests and adds delay. WebSockets are too heavy for a one-way feed. SSE fits live counters and notifications.

**Scaling and security**
Each user connects to a nearby edge location, but real viewer counts would need a shared source such as Redis pub/sub. Real projects also need authentication and connection limits. My feed is a simulation.

## Step 5: Global performance and monitoring

**Measuring performance in different countries**
Core Web Vitals (FCP, LCP, INP, CLS) and TTFB are measured in the browser with `useReportWebVitals` and sent with `sendBeacon` to `/api/metrics`. For streaming apps, video start time and rebuffering rate would matter too.

**Caching with edge infrastructure**
`s-maxage` lets the CDN keep a response, `stale-while-revalidate` serves a stale one while it refreshes in the background, `Vary` separates the cache by country, and `no-store` is for dynamic or personal data.

**Cold starts and bundle size**
Edge functions should be small. My edge routes import no external packages and use only Web APIs, which is the best optimization. Heavy libraries belong in the Node runtime. Route sizes can be checked with `npm run build`.

**Geographic load balancing**
The platform routes each request to the nearest edge location. My part is correct cache keys (`Vary`) and region-based content.

**Monitoring**
`Server-Timing` shows response time in DevTools. The `/api/metrics` collector keeps recent values in memory, which is enough for a demo. Real systems would use a database or a monitoring service.

**Trade-offs and cost**
Edge invocations and data transfer cost money. A high cache hit rate lowers the cost. Not everything should move to the edge, only what benefits from being close to the user.

## Challenges and fixes

- **Tailwind config:** in Tailwind v4 `tailwind.config.ts` is not created by default. I added it and linked it with `@config` using the correct relative path (the project has no `src/` folder).
- **`cacheComponents` conflict:** this Next.js 16 setting is not compatible with `export const runtime = 'edge'` (and with route segment config such as `dynamic`). I removed `cacheComponents` and `partialPrefetching` from `next.config.ts`, while keeping the Tailwind Turbopack rule.
- **Dynamic import error:** an empty `Player.tsx` without `export default` caused an "Element type is invalid" error.
- **Geo headers on localhost:** they do not exist, so I added a fallback and a development-only override.

## Key takeaways

1. Edge is about being close to the user: fast and light, but limited.
2. Streaming lets a page show up piece by piece instead of waiting for the slowest part.
3. SSE is a simple way to push live data from server to browser, and reconnect logic is part of doing it properly.
4. Caching and measurement go together: cache what can be shared, and measure to know what to improve.
