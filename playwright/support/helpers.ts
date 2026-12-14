const MONTHS = [
  "jan.", "fev.", "mar.", "abr.", "mai.", "jun.",
  "jul.", "ago.", "set.", "out.", "nov.", "dez.",
] as const;

export function formatDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);

  if (!match) {
    throw new Error(`Invalid format: "${isoDate}". Expected YYYY-MM-DD.`);
  }

  const [, year, month, day] = match;
  const yearNumber = Number(year);
  const monthNumber = Number(month);
  const dayNumber = Number(day);

  const isLeapYear =
    (yearNumber % 4 === 0 && yearNumber % 100 !== 0) || yearNumber % 400 === 0;

  const daysInMonth = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  if (
    monthNumber < 1 ||
    monthNumber > 12 ||
    dayNumber < 1 ||
    dayNumber > daysInMonth[monthNumber - 1]
  ) {
    throw new Error(`Invalid date: "${isoDate}".`);
  }
  return `${day} de ${MONTHS[monthNumber - 1]} de ${year}`;
}