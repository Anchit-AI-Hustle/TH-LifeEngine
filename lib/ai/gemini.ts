// One place for the Gemini key and the default model of the lighter AI
// features (diet, chat, Custom GPT plans). The main plan generator picks its
// own models (app/api/lifeengine/generate/route.ts).
//
// gemini-1.5-flash-8b, the old default, is no longer served by Google, so
// every call that relied on it failed. Override with GEMINI_MODEL.
export const GEMINI_LIGHT_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';

/**
 * The configured Gemini key, whichever of the names the deployment uses.
 * GEMINI_API_KEY_TH_LIFEENGINE is this app's own key, kept separate from the
 * keys other apps use so one app's quota never spends another's.
 */
export function geminiApiKey(): string | null {
  const key =
    process.env.GEMINI_API_KEY_TH_LIFEENGINE ||
    process.env.GOOGLE_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_AI_API_KEY;
  return key && key.trim() ? key.trim() : null;
}

/**
 * True when Google refuses the model itself for this key: no quota left (429,
 * "quota", "resource has been exhausted"; free-tier keys get none for the Pro
 * models) or the model is not served (404 / "model ... not found"). Retrying
 * the same model will not help; another model might.
 */
export function isModelUnavailableError(error: unknown): boolean {
  if (!error) return false;
  const message = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return (
    message.includes('429') ||
    message.includes('quota') ||
    message.includes('resource has been exhausted') ||
    message.includes('404') ||
    (message.includes('model') && message.includes('not found'))
  );
}
