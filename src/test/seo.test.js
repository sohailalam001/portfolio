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
    expect(html).toContain('<link rel="canonical" href="https://sohaildevopscode.vercel.app/" />');
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:description"');
    expect(html).toContain('property="og:url" content="https://sohaildevopscode.vercel.app/"');
    expect(html).not.toContain('example.com');
    expect(structuredData).not.toBeNull();
    expect(JSON.parse(structuredData[1])).toMatchObject({
      '@type': 'Person',
      name: 'Sohail Alam',
      jobTitle: 'Full-Stack Web Developer',
    });
  });

  it('ships parseable robots and sitemap files with the production domain', async () => {
    const robots = await readFile(join(process.cwd(), 'public/robots.txt'), 'utf8');
    const sitemap = await readFile(join(process.cwd(), 'public/sitemap.xml'), 'utf8');

    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Sitemap: https://sohaildevopscode.vercel.app/sitemap.xml');
    expect(sitemap).toContain('<loc>https://sohaildevopscode.vercel.app/</loc>');
    expect(sitemap.trim()).toMatch(/^<\?xml[\s\S]*<\/urlset>$/);
  });
});
