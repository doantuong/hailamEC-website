import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

function getAllowedHosts(env: Record<string, string>): string[] | undefined {
    const hosts = new Set<string>();
    const appUrl = env.APP_URL || process.env.APP_URL;

    if (appUrl) {
      try {
        const hostname = new URL(appUrl).hostname.trim();
        if (hostname && !hostname.includes('*') && !hostname.startsWith('.')) {
          hosts.add(hostname);
        }
      } catch {
        // Ignore malformed APP_URL and fall back to Vite default host validation
      }
    }

    const extraHosts = env.VITE_ALLOWED_HOSTS || process.env.VITE_ALLOWED_HOSTS;
    if (extraHosts) {
      for (const rawHost of extraHosts.split(',')) {
        const hostname = rawHost.trim();
        if (hostname && !hostname.includes('*') && !hostname.startsWith('.')) {
          hosts.add(hostname);
        }
      }
    }

    return hosts.size > 0 ? Array.from(hosts) : undefined;
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const allowedHosts = getAllowedHosts(env);

    return {
      base: '/',
      server: {
        port: 3000,
        host: '0.0.0.0',
        ...(allowedHosts ? { allowedHosts } : {}),
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      preview: {
        port: 3000,
        host: '0.0.0.0',
        allowedHosts: Array.from(new Set([
          ...(allowedHosts ?? []),
          'ais-pre-bvkzplnqwxdxab3szspcnf-708755115976.asia-southeast1.run.app',
          'hailamec.com',
          'www.hailamec.com',
        ])),
      },
      plugins: [
        react(),
        tailwindcss()
      ],
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.html'),
            vi: path.resolve(__dirname, 'vi/index.html'),
            en: path.resolve(__dirname, 'en/index.html'),
            tools: path.resolve(__dirname, 'tools.html')
          }
        }
      }
    };
});
