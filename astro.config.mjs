import { defineConfig } from 'astro/config';
import fs from 'node:fs/promises';
import path from 'node:path';

const BLOG_DIR = path.resolve(process.cwd(), 'src/content/blog');
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BASE = '/blog';

function localStudioPlugin() {
  return {
    name: 'local-studio-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const urlPath = req.url?.split('?')[0] ?? '';
        const apiIdx = urlPath.indexOf('/api/studio/');
        if (apiIdx === -1) return next();

        const route = urlPath.slice(apiIdx);
        res.setHeader('Content-Type', 'application/json');

        if (route === '/api/studio/status' && req.method === 'GET') {
          res.end(JSON.stringify({ localWriteEnabled: true }));
          return;
        }

        if (route === '/api/studio/posts' && req.method === 'GET') {
          try {
            await fs.mkdir(BLOG_DIR, { recursive: true });
            const entries = await fs.readdir(BLOG_DIR);
            const posts = await Promise.all(
              entries
                .filter((f) => f.endsWith('.md'))
                .sort()
                .map(async (file) => {
                  const raw = await fs.readFile(path.join(BLOG_DIR, file), 'utf-8');
                  return { slug: file.replace(/\.md$/, ''), raw };
                })
            );
            res.end(JSON.stringify({ posts }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: String(err) }));
          }
          return;
        }

        if (route === '/api/studio/save' && req.method === 'POST') {
          try {
            const chunks = [];
            for await (const chunk of req) chunks.push(chunk);
            const body = JSON.parse(Buffer.concat(chunks).toString('utf-8'));
            const slug = String(body.slug || '').trim().toLowerCase();
            const content = String(body.content || '');

            if (!SLUG_RE.test(slug)) {
              res.statusCode = 400;
              res.end(
                JSON.stringify({
                  error: 'Slug must use lowercase letters, numbers, and hyphens only.',
                })
              );
              return;
            }

            await fs.mkdir(BLOG_DIR, { recursive: true });
            const target = path.resolve(BLOG_DIR, `${slug}.md`);
            if (!target.startsWith(BLOG_DIR + path.sep)) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Invalid path.' }));
              return;
            }

            await fs.writeFile(target, content, 'utf-8');
            res.end(
              JSON.stringify({
                ok: true,
                file: `src/content/blog/${slug}.md`,
                url: `${BASE}/writing/${slug}`,
              })
            );
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: String(err) }));
          }
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  site: 'https://sniyaz.github.io',
  base: BASE,
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      defaultColor: false,
      wrap: false,
    },
  },
  vite: {
    plugins: [localStudioPlugin()],
  },
});
