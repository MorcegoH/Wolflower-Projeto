import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

/**
 * Copia src/assets para o build, para que endereços fixos como "/src/assets/images/..." (formato
 * das imagens geradas no AI Studio) continuem válidos em produção. Não remover.
 */
export function copySourceAssets(): Plugin {
  let rootDir = '';
  let outDir = '';

  return {
    name: 'wolflower-copy-source-assets',
    apply: 'build',
    configResolved(config) {
      rootDir = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle(error) {
      const source = path.join(rootDir, 'src/assets');
      if (error || !fs.existsSync(source)) return;
      fs.cpSync(source, path.join(outDir, 'src/assets'), { recursive: true });
    },
  };
}
