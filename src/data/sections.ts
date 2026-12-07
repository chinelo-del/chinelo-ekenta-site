export interface SectionItem {
  num: string;
  label: string;
  id: string;
}

export const sections: SectionItem[] = [
  { num: '01', label: 'Say hello', id: 'hello' },
  { num: '02', label: 'Read the brief', id: 'brief' },
  { num: '03', label: 'See how I deliver', id: 'method' },
  { num: '04', label: 'Check the rail', id: 'rail' },
  { num: '05', label: 'Ask for receipts', id: 'receipts' },
  { num: '06', label: 'Do the climb', id: 'climb' },
  { num: '07', label: 'Plan my Saturday', id: 'off-the-clock' },
  { num: '08', label: 'Read kind words', id: 'kind-words' },
  { num: '09', label: 'Send a sweet message', id: 'say-hi' },
];

export const sectionById = (id: string): SectionItem => {
  const s = sections.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown section ${id}`);
  return s;
};
