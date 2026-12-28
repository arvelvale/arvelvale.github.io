// 中文按字计，英文按单词计。列表、文章页与阅读进度使用同一估算。
export function countWords(body: string): number {
  const plainBody = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/[#>*_\-\[\]()`~|]/g, ' ');
  const chineseCount = (plainBody.match(/[一-鿿]/g) || []).length;
  const wordLikeCount = (plainBody.match(/[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*/g) || []).length;
  return chineseCount + wordLikeCount;
}

export function readingMinutes(words: number): number {
  return Math.max(1, Math.ceil(words / 420));
}
