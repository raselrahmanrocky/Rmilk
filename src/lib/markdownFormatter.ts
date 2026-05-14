export function formatMarkdown(text: string): string {
  let result = text;

  result = result.split('\n').map(line => line.trimEnd()).join('\n');

  result = result.replace(/\n{3,}/g, '\n\n');

  result = result.replace(/([^\n])\n(#+\s)/g, '$1\n\n$2');
  result = result.replace(/(#+\s[^\n]+)(\n)(?=[^\n#\n-])/g, '$1\n\n');

  result = result.replace(/^(\s*[-*]\s[^\n]+)\n{2}(?=\s*[-*]\s)/gm, '$1\n');

  result = result.replace(/^(\d+\.\s[^\n]+)\n{2}(?=\s*\d+\.\s)/gm, '$1\n');

  result = result.replace(/^>\s[^\n]+(\n>)+\n(?=[^>\n])/gm, (match) => {
    return match.replace(/(\n>)\n(?=[^>])/g, '$1');
  });

  result = result.trim();

  return result;
}