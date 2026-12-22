// The safety plan as plain text: what "Download", "Share" and "Restore" use. It reads well on its own
// (for a trusted person, or on a phone with no browser data left) and can be read back in.
export type Answers = Record<string, string>;
type Part = { id: string; title: string };

const LINES_HEADING = '# Crisis lines';

export function planToText(parts: Part[], answers: Answers, lines: string[], date: string): string {
  const filled = parts
    .filter((p) => answers[p.id]?.trim())
    .map((p) => `# ${p.title}\n${answers[p.id].trim()}`);
  return ['My safety plan\nSaved ' + date, ...filled, [LINES_HEADING, ...lines].join('\n')].join('\n\n') + '\n';
}

// Only a line that is exactly "# <step title>" starts a step, so a "#" inside an answer is left alone.
// Returns null when the text has no step in it, i.e. it isn't a plan saved from this page.
export function textToPlan(parts: Part[], text: string): Answers | null {
  const found: Record<string, string[]> = {};
  let current: string[] | null = null;
  for (const line of text.replace(/^\uFEFF/, '').split(/\r\n?|\n/)) {
    const part = parts.find((p) => line.trimEnd() === `# ${p.title}`);
    if (part) current = found[part.id] = [];
    else if (line.trimEnd() === LINES_HEADING) current = null;
    else current?.push(line);
  }
  const answers = Object.fromEntries(
    Object.entries(found).map(([id, body]) => [id, body.join('\n').trim()]).filter(([, value]) => value),
  );
  return Object.keys(answers).length ? answers : null;
}

export type Phone = { name: string; dial: string; tel: string };

// Phone numbers someone has typed into a box, so each can be tapped to call. `name` is whatever was
// written just before the number on the same line ("Mama 0917 …" gives "Mama"), if it's short.
export function findPhones(text: string): Phone[] {
  const phones: Phone[] = [];
  for (const line of text.split('\n')) {
    let from = 0;
    for (const m of line.matchAll(/(?<![\w+])(?:\+|\()?\d(?:[ \t().-]{0,2}\d)+(?!\w)/g)) {
      const dial = m[0];
      const tel = dial.replace(/[^\d+]/g, '');
      const digits = tel.replace('+', '').length;
      const before = line.slice(from, m.index);
      from = m.index + dial.length;
      const isDate = /^\d{4}-\d{2}-\d{2}$/.test(dial);
      if (isDate || !(tel === '911' || tel === '1553' || (digits >= 7 && digits <= 13))) continue;
      if (phones.some((p) => p.tel === tel)) continue;
      const name = before.split(/[,;/]|\. /).pop()!.replace(/^[\s\-–—:•*()]+|[\s\-–—:(]+$/g, '');
      phones.push({ name: name.length <= 30 ? name : '', dial, tel });
    }
  }
  return phones;
}
