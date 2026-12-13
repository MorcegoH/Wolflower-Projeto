import express from 'express';
import type { Express } from 'express';
import path from 'node:path';
import { isProduction } from './config.ts';

const distDir = path.resolve(import.meta.dirname, '../dist');

/** Em desenvolvimento usa o Vite; em produção, os arquivos gerados por `npm run build`. */
export async function serveFrontend(app: Express): Promise<void> {
  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
    return;
  }

  // Os nomes em /assets mudam a cada alteração, então podem ficar em cache por tempo indefinido.
  app.use('/assets', express.static(path.join(distDir, 'assets'), { immutable: true, maxAge: '1y' }));
  // "html" faz /solucoes responder com solucoes.html.
  app.use(express.static(distDir, { extensions: ['html'] }));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'), (error) => {
      if (error && !res.headersSent) res.status(404).send('Build não encontrado.');
    });
  });
}
