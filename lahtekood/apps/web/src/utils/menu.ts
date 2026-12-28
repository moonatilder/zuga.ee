import { getCategoryUrl } from './routes';

/** Menüü sisu nii päise nöörile kui ka telefoni menüüle. */
export function menuItems(language: 'et' | 'en', pathname: string) {
  const et = language === 'et';
  const base = `/${language}/`;
  const section = (category: string) => base + getCategoryUrl(category, language);
  const item = (label: string, href: string, match?: string) => ({
    label, href, current: Boolean(match && pathname.startsWith(match)),
  });
  return [
    item(et ? 'Kava' : 'Calendar', `${section('kalender')}/${et ? 'tulemas' : 'upcoming'}`, section('kalender')),
    item(et ? 'Lavastused' : 'Performances', section('etendused'), section('etendused')),
    item(et ? 'Töötoad' : 'Workshops', section('workshopid'), section('workshopid')),
    item(et ? 'Meist' : 'About', `${base}#meist`, section('about')),
    item(et ? 'Kontakt' : 'Contact', '#kontakt'),
  ];
}
