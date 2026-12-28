# Connect Gemini to GENKI Night Express

The existing GitHub Pages website stays where it is. Units 1 and 2 have AI teacher buttons for open responses and AI partner buttons for original pair and role-play activities. Regular exercises remain usable without AI.

## 1. Create the personal Cloudflare Worker

1. Open https://dash.cloudflare.com/ and choose **Workers & Pages**.
2. Select **Create application**, then create a Worker (start from the Hello World template if offered).
3. Name it `genki-night-express-ai` and deploy it.
4. Open the Worker, select **Edit code**, replace all the starter code with the entire contents of [ai-backend/worker.js](ai-backend/worker.js) (use Raw to copy it), and select **Deploy**.
5. Copy the resulting HTTPS URL ending in `.workers.dev`.

## 2. Add both secrets (required)

In the Worker, open **Settings → Variables and Secrets → Add**. Choose the type **Secret**, not plaintext.

| Secret name (exact case) | Value |
|---|---|
| GEMINI_API_KEY | Your existing Google AI Studio Gemini API key |
| NIGHT_EXPRESS_TOKEN | A different, high-entropy random password of at least 24 characters (32 or more recommended). Generate and store it in your password manager. |

Deploy the settings. Never use your Gemini key as the Night Express token. Never put either secret in the Worker source, GitHub, or chat.

The Worker is locked to the current site origin (`https://derkalven.github.io`) and requires the personal bearer token. It will not call Gemini without both secrets and valid authentication. It accepts only bounded inputs at its specific tutor endpoint; no external tools are enabled. The code supports an optional Cloudflare Rate Limiting binding named `AI_RATE_LIMITER`. Keep the Gemini project unbilled on its free tier while testing; quotas vary by project, and paid API usage is separate from Google AI Pro.

## 3. Connect to Night Express

1. Open [Unit 1](https://derkalven.github.io/genki-night-express/?unit=1) or [Unit 2](https://derkalven.github.io/genki-night-express/?unit=2).
2. Select **AI tutor · 先生**, or **Study settings → Connect Gemini**.
3. Enter the Worker URL and your NIGHT_EXPRESS_TOKEN. The Gemini API key never goes in Night Express.
4. Tap **Save & test connection**. It sends one small real Gemini request; success confirms the Worker and model are working.
5. Repeat on each device/browser tab as needed. The URL is saved locally; your separate token is retained in session storage for the tab and not exported in study progress.
6. Open a textbook/workbook open question, enter your answer and select **AI check · 先生**. Pair work uses **Practise with AI · 会話**. Study mode provides immediate corrections; conversation mode provides feedback after **Finish & review**. Fixed-information exercises still require the learner to record discovered prices/owners in the worksheet.

AI receives only the selected exercise, answer and relevant cue/context / recent role-play transcript, not PDF files, audio recordings, unrelated progress, or access credentials in the model prompt. The free Gemini tier may use submitted data to improve Google's products; use fictional personal information. Review history is local and part of the normal study backup. Unverified listening exercises and handwriting are not sent to AI. Closed-form grading remains local. AI requires internet and can make errors; it is not the publisher's official key.

## Troubleshooting

- **403 / non-JSON when opening the Worker URL:** This is an API, not a website. Test through Night Express, not directly in a browser tab.
- **Incorrect token:** Match your separate token to the Cloudflare secret exactly.
- **Worker not configured:** Add both secrets with the exact uppercase names and deploy.
- **Gemini rejected key or model:** Check the Gemini API key, project status, and model access in AI Studio.
- **Quota reached:** Wait for the project quota to reset; don't enable paid billing unless you intend to pay.
- Initial model is Gemini 3.5 Flash-Lite. If availability changes, adjust the constant in worker.js.

For Wrangler developers, the backend configuration is in `ai-backend/wrangler.toml`. Use `wrangler secret put GEMINI_API_KEY` and `wrangler secret put NIGHT_EXPRESS_TOKEN` privately. Do not commit secret files.
