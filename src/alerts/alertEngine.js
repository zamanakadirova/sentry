import { sendTelegram } from "../services/telegram.service.js";

const alertState = new Map(); // защита от спама (in-memory cooldown)

export async function handleAlert({ issueKey, error, service, app }) {

  const lastSent = alertState.get(issueKey);
  const now = Date.now();

  // cooldown 60 sec
  if (lastSent && now - lastSent < 60000) {
    return;
  }

  alertState.set(issueKey, now);

  await sendTelegram(`
🚨 <b>ALERT</b>

Service: ${service}
App: ${app}
Error: ${error}

Sentry Issue: ${issueKey}
  `);
}