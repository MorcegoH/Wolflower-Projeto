import { courses } from '@/content/courses';
import { seo } from '@/content/seo';
import type { AppRoute } from './routes';

const COURSES_SCHEMA_ID = 'wolflower-schema-courses';

/** Mantém título, metatags e dados estruturados em dia quando a navegação ocorre sem recarregar. */
export function updateSeoMetadata(route: AppRoute, canonicalUrl: string): void {
  const { title, description } = seo[route];
  document.title = title;

  setMeta('name', 'description', description);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', canonicalUrl);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);

  upsertHeadElement('link[rel="canonical"]', 'link', { rel: 'canonical', href: canonicalUrl });
  updateCoursesSchema(route);
}

function setMeta(key: 'name' | 'property', name: string, content: string): void {
  upsertHeadElement(`meta[${key}="${name}"]`, 'meta', { [key]: name, content });
}

function upsertHeadElement(
  selector: string,
  tagName: string,
  attributes: Record<string, string>
): HTMLElement {
  const element =
    document.head.querySelector<HTMLElement>(selector) ??
    document.head.appendChild(document.createElement(tagName));

  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  return element;
}

function updateCoursesSchema(route: AppRoute): void {
  if (route !== '/treinamentos') {
    document.getElementById(COURSES_SCHEMA_ID)?.remove();
    return;
  }

  const script = upsertHeadElement(`#${COURSES_SCHEMA_ID}`, 'script', {
    id: COURSES_SCHEMA_ID,
    type: 'application/ld+json',
  });
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Wolflower Academy - Treinamentos Corporativos',
    itemListElement: courses.map((course, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Course',
        name: course.title,
        description: course.topics.join('. '),
        provider: {
          '@type': 'Organization',
          name: 'Wolflower Business Consulting',
        },
        educationalLevel: course.audience,
      },
    })),
  });
}
