/** Dates that have to be right on the day you open the page, not the day it was built. */
export const CLOSED: Record<string, string> = { '24.12': 'Wigilia', '25.12': 'święta', '01.01': 'Nowy Rok' };
export const dm = (x: Date) => `${String(x.getDate()).padStart(2, '0')}.${String(x.getMonth() + 1).padStart(2, '0')}`;
/** the next n Wednesdays, today included until the listening starts at 20:00, skipping days we are closed */
export function wednesdays(now: Date, n: number) {
  const out: string[] = [];
  const x = new Date(now); x.setHours(12, 0, 0, 0);
  if (!(now.getDay() === 3 && now.getHours() < 20)) x.setDate(x.getDate() + ((3 - x.getDay() + 7) % 7 || 7));
  while (out.length < n) { if (!CLOSED[dm(x)]) out.push(dm(x)); x.setDate(x.getDate() + 7); }
  return out;
}
export const seatsWord = (n: number) => (n === 1 ? 'miejsce' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'miejsca' : 'miejsc');
