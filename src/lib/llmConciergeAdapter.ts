/**
 * Optional serverless LLM adapter for AQUIA Concierge.
 * Disabled by default in static export (NEXT_PUBLIC_AQUIA_LLM_ENDPOINT unset).
 */
export async function queryOptionalLlmConcierge(
  message: string,
  kbContext: string
): Promise<string | null> {
  const endpoint = process.env.NEXT_PUBLIC_AQUIA_LLM_ENDPOINT;
  if (!endpoint) return null;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, context: kbContext }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { reply?: string };
    return data.reply ?? null;
  } catch {
    return null;
  }
}
