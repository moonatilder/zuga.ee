/** Etenduste kuupäevad kalendri ja avalehe jaoks. */
export interface EventDate {
  date: string;
  time?: string;
  venue_id?: string;
  notes?: string;
  ticketUrl?: string;
  isPremiere: boolean;
  page: any;
}

/** Tänane kuupäev Eestis kujul YYYY-MM-DD */
export const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Tallinn' }).format(new Date());

/** "2027-04-07" → "07.04.2027" */
export const formatDate = (date: string) => date.split('-').reverse().join('.');

export function getEventDates(page: any): EventDate[] {
  const { premiere, showings = [], tickets } = page.data;
  const defaultTicket = tickets?.on_sale ? tickets.platforms?.[0]?.url : undefined;
  const isPremiere = (date: string, time?: string) =>
    date === premiere?.date && (!premiere?.time || !time || premiere.time === time);

  const dates: EventDate[] = showings.map((s: any) => ({
    date: s.date,
    time: s.time,
    venue_id: s.venue_id || premiere?.venue_id,
    notes: s.notes,
    ticketUrl: s.ticket_url || defaultTicket,
    isPremiere: isPremiere(s.date, s.time),
    page,
  }));

  // Esietendus lisatakse eraldi ainult siis, kui seda etenduste seas veel pole
  if (premiere?.date && !dates.some(d => d.isPremiere)) {
    dates.push({ ...premiere, ticketUrl: defaultTicket, isPremiere: true, page });
  }
  return dates;
}

const key = (e: EventDate) => `${e.date} ${e.time ?? ''}`;

export const upcoming = (pages: any[]) =>
  pages.flatMap(getEventDates).filter(e => e.date >= today()).sort((a, b) => key(a).localeCompare(key(b)));

export const past = (pages: any[]) =>
  pages.flatMap(getEventDates).filter(e => e.date < today()).sort((a, b) => key(b).localeCompare(key(a)));
