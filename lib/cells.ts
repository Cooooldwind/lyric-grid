export type CellFillResult = {
  target: string[];
  lastIndex: number;
  nextIndex: number;
};

/**
 * 把输入/粘贴的一段文字按字符拆开，忽略空白。
 * 使用 Array.from 按 Unicode 码点拆分，避免把代理对拆坏。
 */
export function splitCellCharacters(value: string): string[] {
  return Array.from(value.replace(/\s+/g, ''));
}

/**
 * 从 startIndex 开始，把一段文字逐格写入词格。
 * 一次输入多个汉字时会自动铺到后续词格，从而支持整句输入。
 * 输入为空时清空当前格。
 */
export function fillCellRange(target: readonly string[], startIndex: number, value: string): CellFillResult {
  const characters = splitCellCharacters(value);
  const next = [...target];
  if (!characters.length) {
    if (startIndex >= 0 && startIndex < next.length) next[startIndex] = '';
    return { target: next, lastIndex: startIndex, nextIndex: startIndex };
  }
  characters.forEach((character, offset) => {
    next[startIndex + offset] = character;
  });
  return {
    target: next,
    lastIndex: startIndex + characters.length - 1,
    nextIndex: startIndex + characters.length,
  };
}
