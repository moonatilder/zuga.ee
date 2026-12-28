import { getCategoryUrl } from './routes';

/** Alamlehe aadress: failinimi on ühtlasi aadressi viimane osa. */
export function pageUrl(page: any): string {
  const name = page.id.replace(/\.md$/, '').split('/').pop();
  return `/${page.data.language}/${getCategoryUrl(page.data.category, page.data.language)}/${name}`;
}

/** Esietenduse kuupäev või, kui täpset päeva ei tea, ainult aasta. */
export const premiereDate = (page: any): string => page.data.premiere?.date ?? String(page.data.premiere_date ?? '');

/** Uuemad esietendused ees, kuupäevata lehed lõpus. */
export const byPremiere = (a: any, b: any) =>
  premiereDate(b).localeCompare(premiereDate(a)) ||
  a.data.title.localeCompare(b.data.title);
