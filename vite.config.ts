import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import * as dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'

dotenv.config()

function localApiPlugin() {
  return {
    name: 'local-api-handler',
    configureServer(server: any) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        if (!req.url?.startsWith('/api/')) {
          return next();
        }

        try {
          const parsedUrl = new URL(req.url, 'http://localhost');
          let apiFile = parsedUrl.pathname.replace(/^\/api\//, '').split('?')[0];

          // Check if direct file exists, e.g. api/admin-login.js
          let filePath = path.resolve(process.cwd(), `api/${apiFile}.js`);
          if (!fs.existsSync(filePath)) {
            // Handle routes like /api/admin-products/123 -> api/admin-product-detail.js
            if (apiFile.startsWith('admin-products')) {
              filePath = path.resolve(process.cwd(), 'api/admin-product-detail.js');
            } else {
              return next();
            }
          }

          // Parse query params into req.query
          const query: Record<string, string> = {};
          parsedUrl.searchParams.forEach((val, key) => {
            query[key] = val;
          });
          req.query = query;

          // Parse body for mutations
          if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method || '')) {
            const chunks: any[] = [];
            for await (const chunk of req) {
              chunks.push(chunk);
            }
            const rawBody = Buffer.concat(chunks).toString('utf-8');
            if (rawBody) {
              try {
                req.body = JSON.parse(rawBody);
              } catch {
                req.body = rawBody;
              }
            } else {
              req.body = {};
            }
          }

          // Decorate res helper functions
          res.status = (statusCode: number) => {
            res.statusCode = statusCode;
            return res;
          };
          res.json = (data: any) => {
            if (!res.headersSent) {
              res.setHeader('Content-Type', 'application/json');
            }
            res.end(JSON.stringify(data));
            return res;
          };

          const relativeImport = `./api/${path.relative(path.resolve(process.cwd(), 'api'), filePath).replace(/\\/g, '/')}`;
          const module = await server.ssrLoadModule(relativeImport);
          if (module?.default && typeof module.default === 'function') {
            await module.default(req, res);
            return;
          }

          next();
        } catch (err: any) {
          console.error('[local-api-handler] Error:', req.url, err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err.message || 'Internal Server Error' }));
          }
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(async ({ mode }) => {
  const plugins = [react(), tailwindcss(), localApiPlugin()];
  try {
    // @ts-ignore
    const m = await import('./.vite-source-tags.js');
    plugins.push(m.sourceTags());
  } catch {}

  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_']);
  const processEnvDefines: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    plugins,
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
  };
})
