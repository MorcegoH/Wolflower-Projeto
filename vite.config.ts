import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import { copySourceAssets } from './build-tools/copySourceAssets.ts';
import { staticPages } from './build-tools/staticPages.ts';

/**
 * Caminho em que o site é publicado. O GitHub Pages informa "/repositorio" no endereço padrão e
 * vazio quando há domínio próprio; nesse caso o site fica na raiz.
 */
function resolveBasePath(rawPath = ''): string {
  const basePath = rawPath.trim().replace(/^\/+|\/+$/g, '');
  return basePath ? `/${basePath}/` : '/';
}

export default defineConfig(({ mode }) => {
  // Variáveis do sistema e dos arquivos .env, inclusive as que não começam com VITE_.
  const env = loadEnv(mode, import.meta.dirname, '');
  const siteUrl = env.SITE_URL?.trim().replace(/\/+$/, '') || undefined;
  // No AI Studio, DISABLE_HMR desliga o recarregamento para evitar piscadas durante as edições.
  const isHmrDisabled = env.DISABLE_HMR === 'true';

  return {
    base: resolveBasePath(env.VITE_BASE_PATH),
    plugins: [react(), tailwindcss(), copySourceAssets(), staticPages({ siteUrl })],
    resolve: {
      alias: { '@': path.resolve(import.meta.dirname, 'src') },
    },
    server: {
      hmr: !isHmrDisabled,
      watch: isHmrDisabled ? null : {},
    },
  };
});
