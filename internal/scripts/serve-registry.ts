// Serves apps/www/public on http://localhost:4400 for local registry testing:
//   npx shadcn@latest add http://localhost:4400/r/button.json
import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import { extname, join, normalize } from "node:path"
import { root } from "./lib/items.ts"

const port = Number(process.env.PORT ?? 4400)
const publicDir = join(root, "apps/www/public")
const types: Record<string, string> = {
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
}

createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname)
  const file = normalize(join(publicDir, urlPath))
  if (!file.startsWith(publicDir) || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404, { "access-control-allow-origin": "*" }).end("Not found")
    return
  }
  res.writeHead(200, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
    "access-control-allow-origin": "*",
  })
  createReadStream(file).pipe(res)
}).listen(port, () => console.log(`registry: serving apps/www/public at http://localhost:${port}`))
