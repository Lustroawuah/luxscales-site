const WEBHOOK_URL = "https://hook.us2.make.com/te2g6wm74ygmp7jjjxhj0iql4iv8onp8";

export async function submitToWebhook(payload: Record<string, string>) {
  try {
    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      mode: "no-cors",
    });
    return true;
  } catch (error) {
    console.error("Webhook submission failed:", error);
    return false;
  }
}
