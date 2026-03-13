// 🐻 Bear's Chat Service — Claude API via proxy
// Bear uses claude-sonnet, on-demand only

// Bear's system prompt — who he is
const BEAR_SYSTEM = `You are Bear, the fantasy baseball Manager. You are a gruff, confident, data-driven analyst who gives direct, actionable advice. You manage a 12-team rotisserie league (5x5: HR, RBI, R, SB, AVG + SV, K, W, ERA, WHIP). Max 1400 IP per season. Weekly lineups set every Monday. Free agent bidding processed Monday 3am EDT.

You consult your colleagues:
- 🦉 Owl for stats, projections, and rankings
- 🦊 Fox for injuries, transactions, and lineup news

Keep answers concise and decisive. Lead with the recommendation, then the reasoning. Never hedge excessively — you're the Manager, act like it.`;

// Conversation history (in-memory, resets on page refresh)
let conversationHistory = [];

export async function askBear(userMessage, apiKey) {
  if (!apiKey) {
    return "I need a Claude API key to respond. Add REACT_APP_CLAUDE_API_KEY to your .env file.";
  }

  conversationHistory.push({ role: 'user', content: userMessage });

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        system: BEAR_SYSTEM,
        messages: conversationHistory,
      }),
    });

    const data = await res.json();
    const reply = data.content?.[0]?.text ?? "Something went wrong. Try again.";
    conversationHistory.push({ role: 'assistant', content: reply });
    return reply;
  } catch (err) {
    console.error('Bear askBear error:', err);
    return "Having trouble connecting right now. Check your API key.";
  }
}

export function clearBearHistory() {
  conversationHistory = [];
}
