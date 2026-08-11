// Entry point — starts the public site API.
//
// Local dev:  node server/index.js   (PORT defaults to 8787)
// Render:     deploy server/ as a separate Web Service, Start Command
//             `node server/index.js`; Render injects PORT. Set CORS_ORIGIN to
//             the static site's origin.

import { createApp } from './app.js'

const PORT = Number(process.env.PORT) || 8787
const allowOrigin = process.env.CORS_ORIGIN

createApp({ allowOrigin }).listen(PORT, () => {
  console.log(`MIP site API listening on http://localhost:${PORT}`)
})
