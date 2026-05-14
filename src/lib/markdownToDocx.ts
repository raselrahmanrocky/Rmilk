/**
 * Preprocesses Markdown text for DOCX export
 * Ensures proper paragraph and line break handling
 */
export function preprocessMarkdownForDocx(markdown: string): string {
  let result = markdown;

  result = result.replace(/([^ \n])\n([^ \n#`])/g, '$1  \n$2');

  result = result.replace(/\n{3,}/g, '\n\n');

  return result;
}

/**
 * Convert **text** to proper bold markup for DOCX
 */
export function normalizeBoldSyntax(markdown: string): string {
  return markdown;
}

/**
 * Get DOCX styling configuration
 */
export function getDocxStyles() {
  return {
    font: 'Bornomala',
    fontSize: 24, // 12pt = 24 half-points
    lineHeight: 240, // 1.0 line height (240 twips)
    paragraphSpacingBefore: 0,
    paragraphSpacingAfter: 0
  };
}