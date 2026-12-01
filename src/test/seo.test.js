import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('search metadata', () => {
  it('includes a description, social metadata, and Person structured data', async () => {
    const html = await readFile(join(process.cwd(), 'index.html'), 'utf8');
    const structuredData = html.match(
      /<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/,
    );

    expect(html).toContain('name="description"');
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:description"');
    expect(structuredData).not.toBeNull();
    expect(JSON.parse(structuredData[1])).toMatchObject({
      '@type': 'Person',
      name: 'Sohail Alam',
      jobTitle: 'Full-Stack Web Developer',
    });
  });

  it('ships parseable robots and sitemap files with an explicit domain placeholder', async () => {
    const robots = await readFile(join(process.cwd(), 'public/robots.txt'), 'utf8');
    const sitemap = await readFile(join(process.cwd(), 'public/sitemap.xml'), 'utf8');

    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Sitemap: https://example.com/sitemap.xml');
    expect(sitemap).toContain('<loc>https://example.com/</loc>');
    expect(sitemap.trim()).toMatch(/^<\?xml[\s\S]*<\/urlset>$/);
  });
});
