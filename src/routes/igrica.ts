// Ruta igrice (u adresi: /#/igrica, jer sajt koristi HashRouter).
export const IGRICA_PATH = '/igrica';

// Isti import koristi i lazy ruta (App.tsx): kad se mis zadrzi na linku/zombiju, kod igre se
// preuzme unapred, pa se igra otvori odmah na klik. Browser ga preuzima samo jednom.
let pending: ReturnType<typeof importIgrica> | null = null;
const importIgrica = () => import('@/pages/igrica/Igrica');
export const loadIgrica = () =>
  (pending ??= importIgrica().catch((error: unknown) => {
    pending = null; // npr. pukla mreza: sledeci pokusaj ponovo preuzima
    throw error;
  }));
