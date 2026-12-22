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

export function birthDateForAge(age: number): string {
  const today = new Date();
  const date = new Date(today.getFullYear() - age, today.getMonth(), today.getDate());
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}