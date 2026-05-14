import { visit } from 'unist-util-visit';

export function remarkParagraphLines() {
  return (tree: any) => {
    const newNodes: any[] = [];
    let currentParagraph: any[] = [];

    const flushParagraph = () => {
      if (currentParagraph.length > 0) {
        newNodes.push({
          type: 'paragraph',
          children: currentParagraph
        });
        currentParagraph = [];
      }
    };

    const processTextNode = (node: any) => {
      const text = node.value;

      if (!text.includes('\n')) {
        currentParagraph.push(node);
        return;
      }

      const lines = text.split('\n');
      const processedParts: any[] = [];

      lines.forEach((line: string, i: number) => {
        if (line === '') {
          processedParts.push({ type: 'text', value: ' ' });
        } else {
          processedParts.push({ type: 'text', value: line });
        }
      });

      const normalizedParts: any[] = [];
      let lastWasBr = false;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (line === '') {
          if (!lastWasBr && normalizedParts.length > 0) {
            normalizedParts.push({ type: 'break', value: 'empty' });
            lastWasBr = true;
          }
        } else {
          normalizedParts.push({ type: 'text', value: line });
          if (i < lines.length - 1) {
            normalizedParts.push({ type: 'break', value: 'line' });
            lastWasBr = true;
          }
        }
      }

      normalizedParts.forEach(part => {
        if (part.type === 'break') {
          if (part.value === 'empty') {
            flushParagraph();
            newNodes.push({
              type: 'html',
              value: '<span class="blank-line"></span>'
            });
          } else {
            newNodes.push({
              type: 'html',
              value: '<br>'
            });
          }
        } else {
          currentParagraph.push({
            type: 'text',
            value: part.value
          });
        }
      });
    };

    visit(tree, 'root', (node: any) => {
      const children = node.children || [];
      const newChildren: any[] = [];
      let buffer: any[] = [];

      children.forEach((child: any) => {
        if (child.type === 'paragraph') {
          const textContent = child.children
            .map((c: any) => c.type === 'text' ? c.value : '')
            .join('');

          if (textContent.includes('\n\n')) {
            if (buffer.length > 0) {
              newChildren.push(...buffer);
              buffer = [];
            }

            child.children.forEach((c: any) => {
              if (c.type === 'text' && c.value.includes('\n\n')) {
                const parts = c.value.split(/(\n\n+)/);

                parts.forEach((part: string) => {
                  if (part.match(/\n\n+/)) {
                    const emptyLines = (part.match(/\n/g) || []).length;
                    if (buffer.length > 0) {
                      newChildren.push({
                        type: 'paragraph',
                        children: buffer
                      });
                      buffer = [];
                    }

                    for (let j = 0; j < Math.min(emptyLines, 3); j++) {
                      newChildren.push({
                        type: 'html',
                        value: '<span class="blank-line"></span>'
                      });
                    }
                  } else if (part.includes('\n')) {
                    const lines = part.split('\n');
                    lines.forEach((line: string, lineIdx: number) => {
                      if (line === '') {
                        newChildren.push({
                          type: 'html',
                          value: '<span class="blank-line"></span>'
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
                      value: '<span class="blank-line"></span>'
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
              buffer = [];
            }
          } else {
            if (buffer.length > 0) {
              newChildren.push(...buffer);
              buffer = [];
            }

            const newParagraphChildren: any[] = [];
            child.children.forEach((c: any) => {
              if (c.type === 'text' && c.value.includes('\n')) {
                const lines = c.value.split('\n');
                lines.forEach((line: string, lineIdx: number) => {
                  if (line === '') {
                    newChildren.push({
                      type: 'html',
                      value: '<span class="blank-line"></span>'
                    });
                  } else {
                    newParagraphChildren.push({ type: 'text', value: line });
                  }

                  if (lineIdx < lines.length - 1 && line !== '') {
                    newChildren.push({
                      type: 'html',
                      value: '<br>'
                    });
                  }
                });
              } else {
                newParagraphChildren.push(c);
              }
            });

            if (newParagraphChildren.length > 0) {
              newChildren.push({
                type: 'paragraph',
                children: newParagraphChildren
              });
            }
          }
        } else if (child.type === 'html' && child.value === '<span class="blank-line"></span>') {
          if (buffer.length > 0) {
            newChildren.push({
              type: 'paragraph',
              children: buffer
            });
            buffer = [];
          }
          newChildren.push(child);
        } else {
          if (buffer.length > 0) {
            newChildren.push({
              type: 'paragraph',
              children: buffer
            });
            buffer = [];
          }
          newChildren.push(child);
        }
      });

      if (buffer.length > 0) {
        newChildren.push({
          type: 'paragraph',
          children: buffer
        });
      }

      node.children = newChildren;
    });
  };
}

export function remarkBold() {
  return (tree: any) => {
    visit(tree, 'strong', (node: any, index: any, parent: any) => {
      if (index !== undefined && parent) {
        const innerText: string[] = [];

        const extractText = (children: any[]) => {
          children.forEach((child: any) => {
            if (child.type === 'text') {
              innerText.push(child.value);
            } else if (child.children) {
              extractText(child.children);
            }
          });
        };

        extractText(node.children);

        parent.children.splice(index, 1, {
          type: 'html',
          value: `<strong>${innerText.join('')}</strong>`
        });
      }
    });
  };
}