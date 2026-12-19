export function onRequestGet({ request }) {
  const { origin } = new URL(request.url);
  const aiAgents = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "Bytespider",
    "Baiduspider",
    "DeepSeekBot",
    "CCBot",
    "Meta-ExternalAgent",
    "Bingbot",
    "YandexBot",
  ];
  const lines = ["User-agent: *", "Allow: /", ""];
  for (const agent of aiAgents) {
    lines.push(`User-agent: ${agent}`, "Allow: /", "");
  }
  lines.push(`Sitemap: ${origin}/sitemap.xml`, "");
  const body = lines.join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
