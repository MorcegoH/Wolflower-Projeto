import type { Plugin, Rolldown } from 'vite';
import { seo } from '../src/content/seo.ts';
import { APP_ROUTES } from '../src/lib/routes.ts';
import type { AppRoute } from '../src/lib/routes.ts';

/** Linha do JSON-LD em index.html que o build troca pela propriedade "logo". */
const LOGO_MARKER = /"__LOGO__": "",/;

interface StaticPagesOptions {
  /** Endereço público do site, sem barra final. Sem ele, sitemap e URLs canônicas são omitidos. */
  siteUrl?: string;
}

/**
 * Gera um HTML por rota (solucoes.html, contato.html...), com título e descrição próprios e o
 * código da página pré-carregado. Sem isso, a hospedagem estática responde 404 nas rotas internas.
 */
export function staticPages({ siteUrl }: StaticPagesOptions): Plugin {
  let base = '/';

  return {
    name: 'wolflower-static-pages',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      base = config.base;
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const shell = bundle['index.html'];
        if (shell?.type !== 'asset') this.error('index.html não encontrado no build.');
        const template = withSchemaLogo(String(shell.source), siteUrl);

        for (const route of APP_ROUTES) {
          const html = renderRoute(template, route, findPageChunks(bundle, route), base, siteUrl);
          if (route === '/') shell.source = html;
          else this.emitFile({ type: 'asset', fileName: `${route.slice(1)}.html`, source: html });
        }

        // Endereços desconhecidos no GitHub Pages recebem o 404.html, que abre a página inicial.
        this.emitFile({ type: 'asset', fileName: '404.html', source: template });
        this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' });
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: renderRobots(siteUrl) });
        if (siteUrl) {
          this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap(siteUrl) });
        }
      },
    },
  };
}

/** Arquivos JS da página da rota: o dela e os que ela importa, exceto o principal. */
function findPageChunks(bundle: Rolldown.OutputBundle, route: AppRoute): string[] {
  const folder = `/src/pages/${route === '/' ? 'home' : route.slice(1)}/`;
  const files = new Set<string>();

  const collect = (fileName: string) => {
    const chunk = bundle[fileName];
    if (chunk?.type !== 'chunk' || chunk.isEntry || files.has(fileName)) return;
    files.add(fileName);
    chunk.imports.forEach(collect);
  };

  for (const output of Object.values(bundle)) {
    if (output.type === 'chunk' && output.isDynamicEntry && output.facadeModuleId?.includes(folder)) {
      collect(output.fileName);
    }
  }
  return [...files];
}

function renderRoute(
  template: string,
  route: AppRoute,
  chunks: string[],
  base: string,
  siteUrl: string | undefined
): string {
  const title = escapeHtml(seo[route].title);
  const description = escapeHtml(seo[route].description);

  const headTags = chunks
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="modulepreload" crossorigin href="${base}${file}" />`);
  if (siteUrl) {
    const url = escapeHtml(`${siteUrl}${route}`);
    headTags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:url" content="${url}" />`,
      ...renderShareImageTags(siteUrl)
    );
  }

  const withMeta = (html: string, name: string, content: string) =>
    html.replace(
      new RegExp(`(<meta\\s+(?:name|property)="${name}"\\s+content=")[^"]*`),
      (_match, opening: string) => opening + content
    );

  let html = template.replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`);
  html = withMeta(html, 'description', description);
  for (const network of ['og', 'twitter']) {
    html = withMeta(html, `${network}:title`, title);
    html = withMeta(html, `${network}:description`, description);
  }
  return html.replace('</head>', () => `  ${headTags.join('\n    ')}\n  </head>`);
}

/** Imagem exibida quando o link é compartilhado. Redes sociais exigem URL absoluta. */
function renderShareImageTags(siteUrl: string): string[] {
  const image = escapeHtml(`${siteUrl}/brand/og-image.png`);
  return [
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Wolflower: Da compra à recompra" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];
}

/** Sem o endereço público do site (build local), a propriedade "logo" fica de fora. */
function withSchemaLogo(html: string, siteUrl: string | undefined): string {
  const logo = siteUrl ? `"logo": ${JSON.stringify(`${siteUrl}/brand/wolflower-icone-512.png`)},` : '';
  return html.replace(LOGO_MARKER, () => logo);
}

function renderRobots(siteUrl: string | undefined): string {
  const rules = 'User-agent: *\nAllow: /\n';
  return siteUrl ? `${rules}\nSitemap: ${siteUrl}/sitemap.xml\n` : rules;
}

function renderSitemap(siteUrl: string): string {
  const urls = APP_ROUTES.map((route) => `  <url><loc>${escapeHtml(siteUrl + route)}</loc></url>`);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

function escapeHtml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}
