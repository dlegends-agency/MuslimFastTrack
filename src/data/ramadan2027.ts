export type StartOptionId = 'feb-7' | 'feb-8' | 'feb-9'

export type StartOption = {
  id: StartOptionId
  label: string
  sublabel: string
  startIso: string
}

export const RAMADAN_START_OPTIONS: StartOption[] = [
  {
    id: 'feb-7',
    label: 'Sun, Feb 7',
    sublabel: 'Early local sighting',
    startIso: '2027-02-07',
  },
  {
    id: 'feb-8',
    label: 'Mon, Feb 8',
    sublabel: 'Astronomical projection',
    startIso: '2027-02-08',
  },
  {
    id: 'feb-9',
    label: 'Tue, Feb 9',
    sublabel: 'Following local sighting',
    startIso: '2027-02-09',
  },
]

export type RamadanDayRow = {
  hijriDay: number
  gregorianLabel: string
  weekday: string
  ashra: 'First 10 · Mercy' | 'Middle 10 · Forgiveness' | 'Last 10 · Refuge'
  isOddLastTen: boolean
  note: string
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function addDaysUtc(isoDate: string, offsetDays: number): Date {
  const [y, m, d] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + offsetDays))
}

export function formatUtcShort(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`
}

export function buildRamadan2027Days(startIso: string): RamadanDayRow[] {
  const rows: RamadanDayRow[] = []

  for (let day = 1; day <= 30; day += 1) {
    const date = addDaysUtc(startIso, day - 1)
    const weekday = WEEKDAYS[date.getUTCDay()]
    const gregorianLabel = formatUtcShort(date)
    const ashra: RamadanDayRow['ashra'] =
      day <= 10
        ? 'First 10 · Mercy'
        : day <= 20
          ? 'Middle 10 · Forgiveness'
          : 'Last 10 · Refuge'
    const isOddLastTen = day >= 21 && day % 2 === 1

    let note = 'Daily fast (Fajr to Maghrib)'
    if (day === 1) note = 'First day of fasting (Taraweeh starts previous evening)'
    else if (day >= 13 && day <= 15) note = '13–15 Ramadan (already fulfilled by Ramadan fast)'
    else if (day === 21) note = 'Last 10 Nights begin · Odd night (21st night starts previous Maghrib)'
    else if (day === 27) note = '27th day · 27th night begins previous evening (widely observed)'
    else if (isOddLastTen) note = `Odd night in Last 10 (${day}th night begins previous Maghrib)`
    else if (day === 29) note = '29th fast · Shawwal crescent sighting evening'
    else if (day === 30) note = '30th fast (if month completes 30 days)'

    rows.push({
      hijriDay: day,
      gregorianLabel,
      weekday,
      ashra,
      isOddLastTen,
      note,
    })
  }

  return rows
}

export function getProjectedSummary(startIso: string) {
  const firstFast = addDaysUtc(startIso, 0)
  const firstTaraweeh = addDaysUtc(startIso, -1)
  const lastTenStart = addDaysUtc(startIso, 20)
  const night27Eve = addDaysUtc(startIso, 25)
  const eid29 = addDaysUtc(startIso, 29)
  const eid30 = addDaysUtc(startIso, 30)

  return {
    firstTaraweeh: `${WEEKDAYS[firstTaraweeh.getUTCDay()]}, ${formatUtcShort(firstTaraweeh)}`,
    firstFast: `${WEEKDAYS[firstFast.getUTCDay()]}, ${formatUtcShort(firstFast)}`,
    lastTenStartEve: `${WEEKDAYS[addDaysUtc(startIso, 19).getUTCDay()]}, ${formatUtcShort(addDaysUtc(startIso, 19))} evening`,
    lastTenFirstDay: `${WEEKDAYS[lastTenStart.getUTCDay()]}, ${formatUtcShort(lastTenStart)}`,
    night27Eve: `${WEEKDAYS[night27Eve.getUTCDay()]}, ${formatUtcShort(night27Eve)} evening`,
    eid29: `${WEEKDAYS[eid29.getUTCDay()]}, ${formatUtcShort(eid29)}`,
    eid30: `${WEEKDAYS[eid30.getUTCDay()]}, ${formatUtcShort(eid30)}`,
  }
}

export type KeyDateItem = {
  title: string
  hijri: string
  projectedGregorian: string
  guidance: string
}

export const KEY_ISLAMIC_DATES_2027: KeyDateItem[] = [
  {
    title: 'Ramadan 2027 Begins',
    hijri: '1 Ramadan 1448 AH',
    projectedGregorian: 'Mon, Feb 8, 2027 (Taraweeh Sun, Feb 7)',
    guidance: 'Confirm with your local mosque on the evening of Feb 7.',
  },
  {
    title: 'Eid al-Fitr',
    hijri: '1 Shawwal 1448 AH',
    projectedGregorian: 'Tue, Mar 9 or Wed, Mar 10, 2027',
    guidance: 'Fasting on Eid day is prohibited. Six days of Shawwal begin after Eid.',
  },
  {
    title: 'Day of Arafah',
    hijri: '9 Dhul-Hijjah 1448 AH',
    projectedGregorian: 'Sat, May 15, 2027 (subject to Dhul-Hijjah sighting)',
    guidance: 'Highly recommended Sunnah fast for non-pilgrims.',
  },
  {
    title: 'Islamic New Year (1449 AH)',
    hijri: '1 Muharram 1449 AH',
    projectedGregorian: 'Sun, Jun 6, 2027',
    guidance: 'Marks the start of Muharram, one of the four sacred months.',
  },
  {
    title: 'Day of Ashura',
    hijri: '10 Muharram 1449 AH',
    projectedGregorian: 'Tue, Jun 15, 2027',
    guidance: 'Traditionally paired with the 9th (Jun 14) or 11th (Jun 16) of Muharram.',
  },
]

export type WhiteDaysRow = {
  hijriMonth: string
  projectedDates: string
  weekdays: string
  note: string
}

export const WHITE_DAYS_2027: WhiteDaysRow[] = [
  {
    hijriMonth: "Sha'ban 1448",
    projectedDates: 'Jan 21 – Jan 23, 2027',
    weekdays: 'Thu – Sat',
    note: 'Last White Days before Ramadan; great warm-up before Feb.',
  },
  {
    hijriMonth: 'Ramadan 1448',
    projectedDates: 'Feb 20 – Feb 22, 2027',
    weekdays: 'Sat – Mon',
    note: 'Part of the obligatory Ramadan fast — no separate fast needed.',
  },
  {
    hijriMonth: 'Shawwal 1448',
    projectedDates: 'Mar 21 – Mar 23, 2027',
    weekdays: 'Sun – Tue',
    note: 'Can be combined with or counted toward the 6 Sunnah days of Shawwal (check your school of thought).',
  },
  {
    hijriMonth: "Dhu al-Qi'dah 1448",
    projectedDates: 'Apr 20 – Apr 22, 2027',
    weekdays: 'Tue – Thu',
    note: 'Sacred month; standard 13th, 14th, 15th fasts.',
  },
  {
    hijriMonth: 'Dhu al-Hijjah 1448',
    projectedDates: 'May 19 – May 21, 2027 (13th–15th)',
    weekdays: 'Wed – Fri',
    note: 'Important caveat: 13 Dhul-Hijjah (May 19) is the last Day of Tashriq when fasting is prohibited in many schools; many Muslims fast the 14th & 15th plus another day that month.',
  },
  {
    hijriMonth: 'Muharram 1449',
    projectedDates: 'Jun 18 – Jun 20, 2027',
    weekdays: 'Fri – Sun',
    note: 'Follows Ashura week in the sacred month of Muharram.',
  },
  {
    hijriMonth: 'Safar 1449',
    projectedDates: 'Jul 17 – Jul 19, 2027',
    weekdays: 'Sat – Mon',
    note: 'Longer Northern Hemisphere summer days; stay hydrated after Maghrib.',
  },
  {
    hijriMonth: "Rabi' al-Awwal 1449",
    projectedDates: 'Aug 15 – Aug 17, 2027',
    weekdays: 'Sun – Tue',
    note: 'Standard 13th, 14th, 15th White Days.',
  },
  {
    hijriMonth: "Rabi' al-Thani 1449",
    projectedDates: 'Sep 14 – Sep 16, 2027',
    weekdays: 'Tue – Thu',
    note: 'Equinox balance — moderate fasting length across most regions.',
  },
  {
    hijriMonth: 'Jumada al-Ula 1449',
    projectedDates: 'Oct 13 – Oct 15, 2027',
    weekdays: 'Wed – Fri',
    note: 'Standard 13th, 14th, 15th White Days.',
  },
  {
    hijriMonth: 'Jumada al-Akhira 1449',
    projectedDates: 'Nov 12 – Nov 14, 2027',
    weekdays: 'Fri – Sun',
    note: 'Shorter Northern Hemisphere winter daylight hours.',
  },
  {
    hijriMonth: 'Rajab 1449',
    projectedDates: 'Dec 11 – Dec 13, 2027',
    weekdays: 'Sat – Mon',
    note: 'Sacred month leading toward the next Ramadan cycle.',
  },
]

export type CalendarFaq = { q: string; a: string }

export const ramadanCalendarFaqs: CalendarFaq[] = [
  {
    q: 'When does Ramadan 2027 start and end?',
    a: 'Astronomical projections (Umm al-Qura) place 1 Ramadan 1448 AH on Monday, February 8, 2027, with the first Taraweeh prayer on Sunday evening, February 7. If Ramadan is 29 days, the last fast is Monday, March 8 and Eid al-Fitr falls on Tuesday, March 9. If 30 days, the last fast is Tuesday, March 9 and Eid falls on Wednesday, March 10.',
  },
  {
    q: 'Why might my local mosque start Ramadan on a different day?',
    a: 'Islamic lunar months begin with the sighting of the new crescent moon (hilal), and communities follow different sighting criteria (local sighting, regional sighting, or astronomical calculation). That is why this calendar lets you shift the entire 30-day table by a day to match your local mosque.',
  },
  {
    q: 'When are the Last 10 Nights and 27th night of Ramadan 2027?',
    a: 'If 1 Ramadan falls on Monday, February 8, 2027, the Last 10 Nights begin after Maghrib on Saturday, February 27 (21st night), and the 27th night falls on Friday evening, March 5, 2027. Believers seek Laylat al-Qadr across all odd nights (21, 23, 25, 27, 29).',
  },
  {
    q: 'When are the White Days (Ayyam al-Beed) in 2027?',
    a: 'The White Days are the 13th, 14th, and 15th of every Hijri month. In 2027, they begin with Sha‘ban 1448 (projected Jan 21–23, 2027) and run monthly through Rajab 1449 (projected Dec 11–13, 2027). During Dhul-Hijjah, the 13th falls on the Days of Tashriq when fasting is restricted in many schools, so check local scholarly guidance.',
  },
  {
    q: 'How long are daily fasts during Ramadan 2027?',
    a: 'Because Ramadan 2027 falls in February and early March, Northern Hemisphere fasts are typically shorter than summer Ramadans — often around 11.5 to 13.5 hours depending on latitude, lengthening gradually toward March. Use the RamadanFastTrack Autophagy & Fasting Calculator to check your exact Suhoor-to-Maghrib hours.',
  },
]
