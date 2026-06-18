const PORT = Number(process.env.PORT ?? 3000)

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>hello-pipeline</title>
<style>
  body { font: 16px/1.6 -apple-system, BlinkMacSystemFont, system-ui, sans-serif; max-width: 600px; margin: 4rem auto; padding: 0 1rem; color: #1d1f22; }
  h1 { font-size: 2rem; margin: 0 0 .5rem; }
  p { color: #555; }
  code { background: #f4f5f7; padding: 2px 6px; border-radius: 3px; font-size: .9em; }
</style>
</head>
<body>
<h1>hello, pipeline</h1>
<p>served by <code>Bun ${Bun.version}</code> inside Docker.</p>
<p>this page exists to give the mesh CI pipeline something real to build and run.</p>
</body>
</html>`

const server = Bun.serve({
  port: PORT,
  fetch() {
    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" },
    })
  },
})

console.log(`listening on http://localhost:${server.port}`)
