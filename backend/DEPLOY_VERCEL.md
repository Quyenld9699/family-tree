# Deploy NestJS Backend to Vercel

## Vercel project configuration

- Set the Vercel project root directory to `backend/`.
- The NestJS serverless entrypoint is `src/server.ts`; `src/main.ts` is for local development.
- Vercel detects the NestJS entrypoint automatically. `vercel.json` keeps the daily cron schedule; do not add custom `builds` or catch-all `routes` here.
- Nest 12 runs as ESM. `package.json` declares `type: module`, and `tsconfig.json` uses `NodeNext`. Keep `.js` extensions on relative imports so the emitted code resolves under Node ESM.
- The Node range in `package.json` permits Node 24.15+ and Node 26. Vercel selects a supported major from this range.

## Environment variables

Set these in the Vercel project's Environment Variables settings:

- `JWT_SECRET_KEY`
- `MONGODB_URI`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `ADMIN_PASSWORD`
- `CRON_SECRET`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

## Routes and scheduled job

- API base path: `/api/v1`
- Swagger: `/api/v1/docs`
- Daily cron: `GET /api/v1/event/cron/daily-notify`, scheduled at `0 0 * * *` and protected by `CRON_SECRET`.
- CORS is configured in both `src/main.ts` and `src/server.ts`; keep their allowed origins in sync.

## Local verification

```bash
yarn install --frozen-lockfile
yarn build
```

Vercel's dashboard/runtime logs should be checked after deployment. A successful TypeScript build does not verify that the serverless function can load and start.
