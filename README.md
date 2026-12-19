# SiFUU X BOT V2 — Starter

## Run locally
1. Install Node.js 18 or newer.
2. Extract this project.
3. In the project folder run `npm install`.
4. Copy `.env.example` to `.env` and edit values if needed.
5. Run `npm start`.
6. Open `http://localhost:3000`.

## Included
- Responsive dashboard
- Demo command engine: `.menu`, `.help`, `.ping`, `.joke`, `.fact`, `.quote`, `.quiz`, `.truth`, `.dare`, `.time`
- `/health` uptime and basic counters
- Basic official Cloud API webhook verification scaffold

## Important limitations
This starter is not yet connected to a WhatsApp account. The command demo works in the website only.
The official WhatsApp Cloud API does not provide the ordinary WhatsApp group-bot moderation features requested here. Do not paste OTPs, pairing codes, session files, or access tokens into public websites or chats. Do not use unofficial pairing-code services; they can expose your account and may lead to restrictions.
For real 24/7 hosting, deploy this Node app to a reputable host with an always-on service and configure restart/health monitoring. No host can guarantee zero downtime.
