export interface AgendaEvent {
  id: string;
  name: string;
  // ISO datumi (YYYY-MM-DD); za dogadjaj od jednog dana start i end su isti.
  start: string;
  end: string;
  // Na kartici se prikazuje samo pocetni datum, iako dogadjaj traje do end (npr. prijave su otvorene do zatvaranja).
  showStartOnly?: boolean;
}

// Zvanicni datumi HZS 2026. Domaci zadatak: privremeno 30.11. - 07.12. (bice promenjeno).
// Redosled je redosled toka na agendi (strelice idu od prvog ka poslednjem).
export const AGENDA_EVENTS: AgendaEvent[] = [
  // Prijave su otvorene od 02.11. do zatvaranja (15.11.), pa je kartica "U toku" sve to vreme.
  { id: 'otvorene-prijave', name: 'Otvorene prijave', start: '2026-11-02', end: '2026-11-14', showStartOnly: true },
  { id: 'zatvorene-prijave', name: 'Zatvorene prijave', start: '2026-11-15', end: '2026-11-15' },
  { id: 'onlajn-test', name: 'Onlajn test', start: '2026-11-22', end: '2026-11-22' },
  { id: 'radionice', name: 'Radionice', start: '2026-11-28', end: '2026-11-29' },
  { id: 'domaci-zadatak', name: 'Domaći zadatak', start: '2026-11-30', end: '2026-12-07' },
  { id: 'hakaton', name: 'Hakaton', start: '2026-12-12', end: '2026-12-13' },
];

export type AgendaStatus = 'done' | 'ongoing' | 'next' | 'upcoming';

const DAY_MS = 24 * 60 * 60 * 1000;

// Lokalni datum kao broj dana, da poredjenje ne zavisi od sata ni vremenske zone.
const toDayNumber = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number);
  return Math.round(Date.UTC(year, month - 1, day) / DAY_MS);
};

export const todayIso = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

// Status svakog dogadjaja za dati dan: zavrseno, u toku, sledece (prvo buduce) ili kasnije.
// daysUntil je broj dana do pocetka (samo za "next").
export const getAgendaStatuses = (events: AgendaEvent[], today: string) => {
  const now = toDayNumber(today);
  let nextFound = false;
  return events.map((event) => {
    const start = toDayNumber(event.start);
    const end = toDayNumber(event.end);
    if (now > end) return { status: 'done' as AgendaStatus, daysUntil: 0 };
    if (now >= start) return { status: 'ongoing' as AgendaStatus, daysUntil: 0 };
    if (!nextFound) {
      nextFound = true;
      return { status: 'next' as AgendaStatus, daysUntil: start - now };
    }
    return { status: 'upcoming' as AgendaStatus, daysUntil: start - now };
  });
};

// "za 1 dan", "za 21 dan", "za 13 dana"...; sutrasnji dogadjaj je "sutra".
export const formatDaysUntil = (days: number) => {
  if (days === 1) return 'Sutra';
  const word = days % 10 === 1 && days % 100 !== 11 ? 'dan' : 'dana';
  return `Za ${days} ${word}`;
};

// "02." / "11." za prikaz datuma u dva reda (dan, mesec), kao u dizajnu.
export const splitDate = (iso: string) => {
  const [, month, day] = iso.split('-');
  return { day: `${day}.`, month: `${month}.` };
};
