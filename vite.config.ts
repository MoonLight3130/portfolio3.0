import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import chatHandler from './api/chat';

// Dev-only middleware so POST /api/chat works under `vite dev`.
// In production, api/chat.ts is served by your hosting platform's
// serverless/Node layer; this plugin is never bundled into the build.
function chatApiDevPlugin(): Plugin {
  return {
    name: 'haran-ai-chat-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
          if (raw.length > 100_000) req.destroy();
        });
        req.on('end', async () => {
          let body: any = {};
          try {
            body = raw ? JSON.parse(raw) : {};
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Invalid JSON body.' }));
            return;
          }

          const fakeReq = { method: req.method, body };
          const fakeRes = {
            statusCode: 200,
            status(code: number) {
              this.statusCode = code;
              return this;
            },
            json(payload: any) {
              res.statusCode = this.statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
            },
          };

          try {
            await chatHandler(fakeReq as any, fakeRes as any);
          } catch (err) {
            console.error('/api/chat dev error:', err);
            if (!res.writableEnded) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Unable to generate a response right now.' }));
            }
          }
        });
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    chatApiDevPlugin(),
  ],
  server: {
    port: 3000,
    host: true,
  },
});
