export type ReceiptLine =
  | { kind: 'centre'; text: string }
  | { kind: 'rule' }
  | { kind: 'item'; label: string; value: number; prefix?: string; suffix?: string; note?: string };

export const receipt = {
  heading: 'Receipts',
  sub: 'Because "trust me" is not a strategy.',
  tear: 'Tear it off',
  kept: 'Keep it. I insist.',
  lines: [
    { kind: 'centre', text: 'CHINELO EKENTA' },
    { kind: 'centre', text: 'JOS, NIGERIA' },
    { kind: 'rule' },
    { kind: 'item', label: 'YEARS IN THE GAME', value: 8, suffix: '+' },
    { kind: 'item', label: 'EVENTS, PROJECTS & PROGRAMMES', value: 200, suffix: '+' },
    { kind: 'item', label: 'PEOPLE REACHED', value: 100000, suffix: '+' },
    { kind: 'item', label: 'AFRICAN COUNTRIES', value: 53 },
    { kind: 'item', label: 'PEOPLE TRAINED', value: 5000, suffix: '+' },
    { kind: 'item', label: 'WOMEN KEPT ONLINE IN 2020', value: 10000, suffix: '+' },
    { kind: 'item', label: 'COMMUNITY GROWN TO', value: 11000, note: '(IN UNDER 6 MONTHS)' },
    { kind: 'item', label: 'PEOPLE HIRED', value: 30, suffix: '+' },
    { kind: 'item', label: 'STAFF TURNOVER CUT', value: 80, suffix: '%' },
    { kind: 'item', label: 'LIVE PROJECTS AT ONCE', value: 18, prefix: '~' },
    { kind: 'rule' },
    { kind: 'centre', text: 'TOTAL: ONE VERY ORGANISED WOMAN' },
    { kind: 'rule' },
    { kind: 'centre', text: 'THANK YOU FOR SCROLLING' },
    { kind: 'centre', text: 'NO REFUNDS ON GOOD VIBES' },
  ] as ReceiptLine[],
};
