// Файл: app/lib/telegram.js
// Общо изпращане на известия в Telegram (ползват го Ask HRUM и формата за контакт).
// Ключовете се четат от променливите във Vercel: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.

// Изпраща обикновен текст. Връща true само ако Telegram отговори успешно.
// При липсващи ключове или грешка записва целия текст в логовете, за да не се губи.
export async function sendTelegram(text, label = 'Telegram') {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const body = String(text).slice(0, 4000); // Telegram позволява до 4096 знака

  if (!token || !chatId) {
    console.warn(`${label}: Telegram keys missing, message not sent:\n` + body);
    return false;
  }

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: body, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return true;
    console.error(`${label}: Telegram error`, r.status, await r.text(), '\n' + body);
  } catch (e) {
    console.error(`${label}: Telegram request failed`, e, '\n' + body);
  }
  return false;
}
