import { seo } from '../content/seo.ts';

export type AppRoute = keyof typeof seo;

export const APP_ROUTES = Object.keys(seo) as AppRoute[];

export function isAppRoute(path: string): path is AppRoute {
  return Object.hasOwn(seo, path);
}
