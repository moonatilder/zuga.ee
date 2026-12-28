import { getCategoryUrl } from './routes';

/** Alamlehe aadress: failinimi on ühtlasi aadressi viimane osa. */
export function pageUrl(page: any): string {
  const name = page.id.replace(/\.md$/, '').split('/').pop();
  return `/${page.data.language}/${getCategoryUrl(page.data.category, page.data.language)}/${name}`;
}

/** Esietenduse kuupäev või, kui täpset päeva ei tea, ainult aasta. */
export const premiereDate = (page: any): string => page.data.premiere?.date ?? String(page.data.premiere_date ?? '');

const MONTHS = {
  et: ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

/** Esietendus nii täpselt, kui teada: 01.03.2004, märts 2002 või 2021. */
export function premiereLabel(page: any): string {
  const [year, month, day] = premiereDate(page).slice(0, 10).split('-');
  if (day) return `${day}.${month}.${year}`;
  return month ? `${MONTHS[page.data.language as 'et' | 'en'][Number(month) - 1]} ${year}` : year;
}

/** Järjestamiseks: kui teada on ainult aasta, siis sama aasta täpsete kuupäevade järel. */
export const premiereOrder = (page: any): string => {
  const date = premiereDate(page);
  return date.length === 4 ? `${date}-13` : date;
};

/** Uuemad esietendused ees, kuupäevata lehed lõpus. */
export const byPremiere = (a: any, b: any) =>
  premiereOrder(b).localeCompare(premiereOrder(a)) ||
  a.data.title.localeCompare(b.data.title);
