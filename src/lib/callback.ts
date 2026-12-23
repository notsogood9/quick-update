export const callbackZone = 'Asia/Kolkata';
export function localDate(now = new Date()) {
 return new Intl.DateTimeFormat('en-CA', {timeZone: callbackZone, year: 'numeric', month: '2-digit', day: '2-digit'}).format(now);
}
export const callbackSlots = Array.from({length: 16}, (_, i) => {
 const minutes = 600 + i * 30;
 const format = (m: number) => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`;
 return {value: `${String(Math.floor(minutes / 60)).padStart(2,'0')}:${String(minutes % 60).padStart(2,'0')}`, label: `${format(minutes)} – ${format(minutes + 30)}`};
});
export function callbackDays(now = new Date()) {
 const today = localDate(now);
 return Array.from({length: 7}, (_, i) => {
  const date = new Date(`${today}T00:00:00Z`); date.setUTCDate(date.getUTCDate() + i);
  const value = date.toISOString().slice(0,10);
  const day = new Intl.DateTimeFormat('en-IN', {timeZone:'UTC', weekday:'short', day:'numeric', month:'short'}).format(date);
  return {value, label: `${i === 0 ? 'Today — ' : i === 1 ? 'Tomorrow — ' : ''}${day}`, sunday: date.getUTCDay() === 0};
 }).filter(day => !day.sunday);
}
export function callbackValid(day: string, slot: string, now = new Date()) {
 return callbackDays(now).some(d => d.value === day) && callbackSlots.some(s => s.value === slot) && new Date(`${day}T${slot}:00+05:30`).getTime() >= now.getTime();
}
