// Файл: app/lib/telegram.js
// Кратки известия в Telegram за нови запитвания от сайта.
// Ключовете се четат от променливите във Vercel: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
//
// ВАЖНО (GDPR): в известията НЕ се пращат лични данни (имена, имейли, телефони,
// текст на съобщения). Самите запитвания се пазят в приложението „HRUM турове“
// (Supabase, ЕС) — виж app/lib/leads.js. Telegram само казва, че има ново запитване.

export const APP_URL = "https://app.hrumstudio.online";

// Изпраща обикновен текст. Връща true само ако Telegram отговори успешно.
// При грешка в логовете отива само причината, не и текстът.
export async function sendTelegram(text, label = "Telegram") {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const body = String(text).slice(0, 4000); // Telegram позволява до 4096 знака

  if (!token || !chatId) {
    console.warn(`${label}: Telegram keys missing, notification not sent`);
    return false;
  }

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: body, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return true;
    console.error(`${label}: Telegram error`, r.status);
  } catch (e) {
    console.error(`${label}: Telegram request failed`, e?.name || "error");
  }
  return false;
}
