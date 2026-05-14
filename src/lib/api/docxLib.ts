/**
 * Preprocesses Markdown text for DOCX export
 * Ensures proper paragraph and line break handling
 */
export function preprocessMarkdownForDocx(markdown: string): string {
  let result = markdown;

  // 1. Fix single newlines - add trailing spaces for soft break
  // But skip: end of lines, before headers, before code blocks
  result = result.replace(/([^ \n])\n([^ \n#`])/g, '$1  \n$2');

  // 2. Normalize multiple empty lines to double newlines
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

/**
 * Custom remark plugin for paragraph line handling
 */
export function remarkParagraphLines() {
  return (tree: any) => {
    const visit = require('unist-util-visit');
    visit(tree, 'root', (node: any) => {
      const children = node.children || [];
      const newChildren: any[] = [];

      children.forEach((child: any) => {
        if (child.type === 'paragraph') {
          const textContent = child.children
            .map((c: any) => c.type === 'text' ? c.value : '')
            .join('');

          if (textContent.includes('\n\n')) {
            let buffer: any[] = [];

            child.children.forEach((c: any) => {
              if (c.type === 'text' && c.value.includes('\n\n')) {
                const parts = c.value.split(/(\n\n+)/);

                parts.forEach((part: string) => {
                  if (part.match(/\n\n+/)) {
                    if (buffer.length > 0) {
                      newChildren.push({
                        type: 'paragraph',
                        children: buffer
                      });
                      buffer = [];
                    }

                    const emptyCount = (part.match(/\n/g) || []).length;
                    for (let j = 0; j < Math.min(emptyCount, 3); j++) {
                      newChildren.push({
                        type: 'html',
                        value: '<br>'
                      });
                    }
                  } else if (part.includes('\n')) {
                    const lines = part.split('\n');
                    lines.forEach((line: string, lineIdx: number) => {
                      if (line === '') {
                        newChildren.push({
                          type: 'html',
                          value: '<br>'
                        });
                      } else {
                        buffer.push({ type: 'text', value: line });
                      }

                      if (lineIdx < lines.length - 1 && line !== '') {
                        newChildren.push({
                          type: 'html',
                          value: '<br>'
                        });
                      }
                    });
                  } else if (part) {
                    buffer.push({ type: 'text', value: part });
                  }
                });
              } else if (c.type === 'text') {
                const lines = c.value.split('\n');
                lines.forEach((line: string, lineIdx: number) => {
                  if (line === '') {
                    newChildren.push({
                      type: 'html',
                      value: '<br>'
                    });
                  } else {
                    buffer.push({ type: 'text', value: line });
                  }

                  if (lineIdx < lines.length - 1 && line !== '') {
                    newChildren.push({
                      type: 'html',
                      value: '<br>'
                    });
                  }
                });
              } else {
                buffer.push(c);
              }
            });

            if (buffer.length > 0) {
              newChildren.push({
                type: 'paragraph',
                children: buffer
              });
            }
          } else if (textContent.includes('\n')) {
            let buffer: any[] = [];

            child.children.forEach((c: any) => {
              if (c.type === 'text' && c.value.includes('\n')) {
                const lines = c.value.split('\n');
                lines.forEach((line: string, lineIdx: number) => {
                  if (line !== '') {
                    buffer.push({ type: 'text', value: line });
                  }

                  if (lineIdx < lines.length - 1) {
                    if (line === '') {
                      newChildren.push({
                        type: 'html',
                        value: '<br>'
                      });
                    } else {
                      newChildren.push({
                        type: 'html',
                        value: '<br>'
                      });
                    }
                  }
                });
              } else {
                buffer.push(c);
              }
            });

            if (buffer.length > 0) {
              newChildren.push({
                type: 'paragraph',
                children: buffer
              });
            }
          } else {
            newChildren.push(child);
          }
        } else {
          newChildren.push(child);
        }
      });

      node.children = newChildren;
    });
  };
}

/**
 * Custom remark plugin to convert soft breaks to <br>
 */
export function remarkSoftBreakToBr() {
  return (tree: any) => {
    const visit = require('unist-util-visit');
    visit(tree, 'text', (node: any, index: any, parent: any) => {
      if (index !== undefined && parent && node.value.includes('\n')) {
        const parts = node.value.split(/(\n)/);
        const newNodes: any[] = [];

        parts.forEach((part: string) => {
          if (part === '\n') {
            newNodes.push({
              type: 'html',
              value: '<br>'
            });
          } else {
            newNodes.push({ type: 'text', value: part });
          }
        });

        if (newNodes.length > 0) {
          parent.children.splice(index, 1, ...newNodes);
        }
      }
    });
  };
}