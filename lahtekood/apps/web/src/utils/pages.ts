import { getCategoryUrl } from './routes';

/** Alamlehe aadress: failinimi on ühtlasi aadressi viimane osa. */
export function pageUrl(page: any): string {
  const name = page.id.replace(/\.md$/, '').split('/').pop();
  return `/${page.data.language}/${getCategoryUrl(page.data.category, page.data.language)}/${name}`;
}

/** Uuemad esietendused ees, kuupäevata lehed lõpus. */
export const byPremiere = (a: any, b: any) =>
  (b.data.premiere?.date ?? '').localeCompare(a.data.premiere?.date ?? '') ||
  a.data.title.localeCompare(b.data.title);
