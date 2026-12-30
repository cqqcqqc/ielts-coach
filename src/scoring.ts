export function correctToBand(n: number) {
  const table = [
    [40, 9],
    [39, 9],
    [37, 8.5],
    [35, 8],
    [33, 7.5],
    [30, 7],
    [27, 6.5],
    [23, 6],
    [20, 5.5],
    [16, 5],
    [13, 4.5],
  ]
  for (const [limit, band] of table) if (n >= limit) return band
  return 4
}

export const overall = (l: number, r: number, w: number, s: number) =>
  Math.round((l + r + w + s) / 2) / 2
export const tokens = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[.,!?]/g, '')
    .split(/\s+/)
    .filter(Boolean)
export function evaluate(text: string) {
  const words = text.split(/\s+/).filter(Boolean)
  const wc = words.length
  // 任务完成度：字数
  const task = wc >= 250 ? 7 : wc >= 200 ? 6 : wc >= 150 ? 5 : 4
  // 连贯衔接：连接词密度
  const links = [
    'however',
    'furthermore',
    'moreover',
    'in addition',
    'for example',
    'for instance',
    'as a result',
    'therefore',
    'in contrast',
    'on the other hand',
    'firstly',
    'secondly',
    'finally',
    'although',
    'while',
  ]
  const linkCount = links.filter((l) => text.toLowerCase().includes(l)).length
  const coherence = linkCount >= 4 ? 7 : linkCount >= 2 ? 6 : linkCount >= 1 ? 5 : 4
  // 词汇多样性：distinct ratio
  const uniq = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z]/g, ''))).size
  const ratio = uniq / wc
  const lex = ratio > 0.6 ? 7 : ratio > 0.5 ? 6 : ratio > 0.4 ? 5 : 4
  // 语法复杂度：长句占比
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 5)
  const longCount = sentences.filter((s) => s.split(/\s+/).length >= 15).length
  const grammar = sentences.length
    ? longCount / sentences.length > 0.4
      ? 7
      : longCount > 0
        ? 6
        : 5
    : 4
  const total = Math.round(((task + coherence + lex + grammar) / 4) * 2) / 2

  return {
    task,
    lex,
    grammar,
    coherence,
    total,
    wc,
    linkCount,
    ratio,
    longCount,
    count: sentences.length,
  }
}
