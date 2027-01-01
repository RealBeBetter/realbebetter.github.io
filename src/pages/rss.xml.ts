import { getCollection } from 'astro:content';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>https://realbebetter.github.io/posts/${p.id}/</link>
      <guid>https://realbebetter.github.io/posts/${p.id}/</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <category>${esc(p.data.category)}</category>
      <description>${esc(p.data.description)}</description>
    </item>`,
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>RealBeBetter</title>
    <link>https://realbebetter.github.io/</link>
    <description>Go / Java backend, AI development.</description>
    <language>zh-CN</language>
${items}
  </channel>
</rss>`,
    { headers: { 'Content-Type': 'application/rss+xml' } },
  );
}
