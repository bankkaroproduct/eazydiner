# env/

Put the Great.Cards partner secret in `env/.env` (already created from `.env.example`, git-ignored), then restart `npm run dev`.

| Variable | What |
|---|---|
| `GREATCARDS_API_KEY` | Partner secret. Covers both credit cards and loans. |
| `GREATCARDS_ENV` | `uat` (https://uat-platform.bankkaro.com/partner) or `prod` (https://platform.bankkaro.com/partner) |
| `GREATCARDS_BASE_URL` | Optional override of the base URL |
| `GREATCARDS_TOKEN_TTL_SECONDS` | Partner-token reuse time if `/token` doesn't state an expiry |
| `GREATCARDS_INIT_BUNDLE_TTL_SECONDS` | Cache time for `/cardgenius/init-bundle` |
| `API_TIMEOUT_MS` | Upstream timeout (UAT can take up to 30 s) |
| `PORT`, `HOST` | Dev server address (default `127.0.0.1:5173`) |

The server exchanges the secret at `POST /token` for a `partner-token`, caches it, and adds it to every call. Neither the secret nor the token reaches the browser or `dist/`. Check status at `/api/health` and `/api/greatcards/health`.
