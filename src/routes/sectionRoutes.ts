export const SECTION_ROUTES = [
  { path: '/', sectionId: 'naslovna', label: 'Naslovna' },
  { path: '/takmicenje', sectionId: 'o-takmicenju', label: 'O takmičenju' },
  { path: '/nagrade', sectionId: 'nagrade', label: 'Nagrade' },
  { path: '/agenda', sectionId: 'agenda', label: 'Agenda' },
  { path: '/radionice', sectionId: 'radionice', label: 'Radionice' },
  { path: '/pitanja', sectionId: 'pitanja', label: 'Pitanja' },
  { path: '/tim', sectionId: 'tim', label: 'Tim' },
  { path: '/partneri', sectionId: 'partneri', label: 'Partneri' },
  { path: '/pravilnik', sectionId: 'pravilnik', label: 'Pravilnik' },
  { path: '/prijava', sectionId: 'prijava', label: 'Prijavi se' },
] as const;

export const SECTION_ROUTE_BY_PATH: ReadonlyMap<string, string> = new Map(
  SECTION_ROUTES.map(({ path, sectionId }) => [path, sectionId]),
);
